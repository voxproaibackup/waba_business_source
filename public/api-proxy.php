<?php
/**
 * VConnect WABA API Proxy
 * Routes requests to existing API server at 192.168.1.150
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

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

// Extract the API path from the current request
$requestPath = parse_url($requestUri, PHP_URL_PATH);
$queryString = parse_url($requestUri, PHP_URL_QUERY);

// Remove the base path and get the API path
$basePath = '/Whatsapp-Channel/public/api';
if (strpos($requestPath, $basePath) === 0) {
    $apiPath = substr($requestPath, strlen($basePath));
} else {
    // Try alternative patterns
    if (strpos($requestPath, '/Whatsapp-Channel/api') === 0) {
        $apiPath = substr($requestPath, strlen('/Whatsapp-Channel/api'));
    } else if (strpos($requestPath, '/api') === 0) {
        $apiPath = $requestPath;
    } else {
        $apiPath = $requestPath;
    }
}

// Ensure API path starts with /api
if (strpos($apiPath, '/api') !== 0) {
    $apiPath = '/api' . $apiPath;
}

// Build the target URL
$targetUrl = $API_BASE_URL . $apiPath;
if ($queryString) {
    $targetUrl .= '?' . $queryString;
}

// Get request body for POST/PUT requests
$requestBody = null;
if (in_array($method, ['POST', 'PUT', 'PATCH'])) {
    $requestBody = file_get_contents('php://input');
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

/**
 * Build headers array for cURL
 */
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