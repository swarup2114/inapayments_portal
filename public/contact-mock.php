<?php
header('Content-Type: application/json');

// Mock endpoint for local testing - simulates PHP email sending
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $fullName = htmlspecialchars($_POST['fullName'] ?? '');
    $email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
    $phoneNumber = htmlspecialchars($_POST['phoneNumber'] ?? '');
    $country = htmlspecialchars($_POST['country'] ?? '');
    $message = htmlspecialchars($_POST['message'] ?? '');

    // Validate required fields
    if (empty($fullName) || empty($email) || empty($phoneNumber) || empty($country) || empty($message)) {
        echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
        exit;
    }

    // Simulate successful email sending for local testing
    echo json_encode([
        'success' => true, 
        'message' => 'Mock: Form data received (local test mode)',
        'data' => [
            'name' => $fullName,
            'email' => $email,
            'phone' => $phoneNumber,
            'country' => $country,
            'message' => $message
        ]
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
