<?php
/**
 * Enhanced API Proxy with Local User Management
 * Handles both VConnect API and local tenant user authentication
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-Tenant-ID, x-tenant-id');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// API server configuration
$API_HOST = '192.168.1.150:8083';
$API_BASE_URL = 'https://' . $API_HOST;

// Get the request details
$method = $_SERVER['REQUEST_METHOD'];
$requestUri = $_SERVER['REQUEST_URI'];
$headers = getallheaders();
$request_body = file_get_contents('php://input');
$data = json_decode($request_body, true);

// Extract the API path
$requestPath = parse_url($requestUri, PHP_URL_PATH);
$queryString = parse_url($requestUri, PHP_URL_QUERY);

// Extract API path - remove /api prefix since we'll add it back in proxyToAPI
if (strpos($requestPath, '/api') === 0) {
    $apiPath = $requestPath; // Keep the full /api/* path
} else {
    $apiPath = '/api' . $requestPath; // Add /api prefix if missing
}

// Debug logging
error_log("PROXY DEBUG - Request Path: " . $requestPath);
error_log("PROXY DEBUG - API Path: " . $apiPath);
error_log("PROXY DEBUG - Method: " . $method);

// Handle tenant login locally
if ($method === 'POST' && strpos($apiPath, '/auth/tenant/login') !== false) {
    handleTenantLogin($data);
}

// For all other requests, proxy to the original API
proxyToAPI($method, $apiPath, $queryString, $headers, $request_body);

function handleTenantLogin($data) {
    $users_file = '/var/www/html/Whatsapp-Channel/users.json';
    
    // Validate input
    if (!isset($data['username']) || !isset($data['password'])) {
        http_response_code(422);
        echo json_encode([
            'success' => false,
            'message' => 'Validation failed',
            'errors' => ['username' => 'The username field is required.', 'password' => 'The password field is required.'],
            'meta' => [
                'timestamp' => date('c'),
                'version' => '1.0',
                'status_code' => 422
            ]
        ]);
        exit;
    }

    // Load users
    if (!file_exists($users_file)) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid credentials',
            'errors' => [],
            'meta' => [
                'timestamp' => date('c'),
                'version' => '1.0', 
                'status_code' => 401
            ]
        ]);
        exit;
    }

    $users = json_decode(file_get_contents($users_file), true) ?: [];
    
    // Find user and verify password
    foreach ($users as $user) {
        if ($user['username'] === $data['username'] && password_verify($data['password'], $user['password'])) {
            // Generate a simple JWT-like token (in production use a proper JWT library)
            $token = base64_encode(json_encode([
                'user_id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email'],
                'tenant_id' => $user['tenant_id'],
                'role' => $user['role'],
                'exp' => time() + 3600
            ]));

            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => [
                    'user' => [
                        'id' => $user['id'],
                        'username' => $user['username'],
                        'email' => $user['email'],
                        'full_name' => $user['full_name'] ?? $user['username'],
                        'type' => 'tenant_user',
                        'role' => $user['role']
                    ],
                    'tokens' => [
                        'access_token' => $token,
                        'token_type' => 'Bearer',
                        'expires_in' => 3600
                    ]
                ],
                'message' => 'Login successful',
                'errors' => [],
                'meta' => [
                    'timestamp' => date('c'),
                    'version' => '1.0',
                    'status_code' => 200
                ]
            ]);
            exit;
        }
    }

    // Invalid credentials
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid credentials',
        'errors' => [],
        'meta' => [
            'timestamp' => date('c'),
            'version' => '1.0',
            'status_code' => 401
        ]
    ]);
    exit;
}

function proxyToAPI($method, $apiPath, $queryString, $headers, $requestBody) {
    global $API_BASE_URL;

    // Build the target URL (apiPath already has /api prefix)
    $targetUrl = $API_BASE_URL . $apiPath;
    if ($queryString) {
        $targetUrl .= '?' . $queryString;
    }

    // Initialize cURL
    $ch = curl_init();

    // Set cURL options
    curl_setopt_array($ch, [
        CURLOPT_URL => $targetUrl,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYPEER => false,
        CURLOPT_SSL_VERIFYHOST => false,
        CURLOPT_HEADER => true,
        CURLOPT_HTTPHEADER => buildHeaders($headers)
    ]);

    // Add request body for POST/PUT requests
    if ($requestBody) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, $requestBody);
    }

    // Execute the request
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $headerSize = curl_getinfo($ch, CURLINFO_HEADER_SIZE);

    // Check for cURL errors
    if (curl_error($ch)) {
        http_response_code(502);
        echo json_encode([
            'error' => 'Gateway Error',
            'message' => 'Failed to connect to API server',
            'details' => curl_error($ch)
        ]);
        curl_close($ch);
        exit;
    }

    curl_close($ch);

    // Extract headers and body
    $responseHeaders = substr($response, 0, $headerSize);
    $responseBody = substr($response, $headerSize);

    // Set response code
    http_response_code($httpCode);

    // Forward response headers (except some that we want to override)
    $headerLines = explode("\r\n", $responseHeaders);
    foreach ($headerLines as $header) {
        if (empty(trim($header)) || strpos($header, 'HTTP/') === 0) continue;
        
        $headerLower = strtolower($header);
        if (strpos($headerLower, 'access-control-') === 0 || 
            strpos($headerLower, 'content-encoding') === 0 ||
            strpos($headerLower, 'transfer-encoding') === 0) {
            continue;
        }
        
        header($header);
    }

    // Output the response body
    echo $responseBody;
}

function buildHeaders($originalHeaders) {
    $curlHeaders = [];
    
    foreach ($originalHeaders as $key => $value) {
        // Skip headers that might cause issues
        $keyLower = strtolower($key);
        if (in_array($keyLower, ['host', 'connection', 'content-length', 'expect'])) {
            continue;
        }
        
        $curlHeaders[] = $key . ': ' . $value;
    }
    
    return $curlHeaders;
}
?>