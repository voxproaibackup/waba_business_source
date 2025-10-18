<?php
/**
 * User Management Endpoint for Tenant Users
 * Handles creation and management of tenant users
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Simple user storage (in production, this would use a database)
$users_file = '/var/www/html/Whatsapp-Channel/users.json';

// Initialize users file if it doesn't exist
if (!file_exists($users_file)) {
    file_put_contents($users_file, json_encode([]));
}

$method = $_SERVER['REQUEST_METHOD'];
$request_body = file_get_contents('php://input');
$data = json_decode($request_body, true);

// Load existing users
$users = json_decode(file_get_contents($users_file), true) ?: [];

switch ($method) {
    case 'POST':
        // Create new user
        if (!isset($data['username']) || !isset($data['password'])) {
            http_response_code(422);
            echo json_encode([
                'success' => false,
                'message' => 'Username and password are required',
                'errors' => []
            ]);
            exit;
        }

        // Check if user already exists
        foreach ($users as $user) {
            if ($user['username'] === $data['username']) {
                http_response_code(409);
                echo json_encode([
                    'success' => false,
                    'message' => 'User already exists',
                    'errors' => []
                ]);
                exit;
            }
        }

        // Create new user
        $new_user = [
            'id' => count($users) + 1,
            'username' => $data['username'],
            'email' => $data['email'] ?? $data['username'] . '@example.com',
            'password' => password_hash($data['password'], PASSWORD_DEFAULT),
            'tenant_id' => $data['tenant_id'] ?? null,
            'role' => $data['role'] ?? 'tenant_user',
            'status' => 'active',
            'created_at' => date('Y-m-d H:i:s')
        ];

        $users[] = $new_user;
        file_put_contents($users_file, json_encode($users, JSON_PRETTY_PRINT));

        // Return user without password
        unset($new_user['password']);
        echo json_encode([
            'success' => true,
            'data' => $new_user,
            'message' => 'User created successfully'
        ]);
        break;

    case 'GET':
        // List all users (remove passwords)
        $safe_users = array_map(function($user) {
            unset($user['password']);
            return $user;
        }, $users);

        echo json_encode([
            'success' => true,
            'data' => $safe_users,
            'message' => 'Users retrieved successfully'
        ]);
        break;

    default:
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed',
            'errors' => []
        ]);
        break;
}
?>