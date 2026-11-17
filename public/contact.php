<?php
header('Content-Type: application/json');

// Enable error reporting for debugging (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Log for debugging
error_log("Contact form submission received: " . date('Y-m-d H:i:s'));
error_log("Request method: " . $_SERVER['REQUEST_METHOD']);
error_log("POST data: " . print_r($_POST, true));

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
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

    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Invalid email address']);
        exit;
    }

    // Email recipients
    $recipients = [
        'info@inapayments.com',
        'Shreya@inapayments.com',
        'inaconnect@inapayments.com',
        'shiva@inapayments.com'
    ];

    // Email headers with proper formatting for better deliverability
    $headers = "From: ina Payments <noreply@inapayments.com>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Return-Path: noreply@inapayments.com\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    $headers .= "X-Priority: 3\r\n";
    $headers .= "X-MSMail-Priority: Normal\r\n";
    $headers .= "X-Mailer: PHP\r\n";
    $headers .= "Date: " . date('r') . "\r\n";
    $headers .= "Message-ID: <" . md5(uniqid(time())) . "@inapayments.com>\r\n";
    $headers .= "X-Authenticated-Sender: inapayments.com\r\n";
    $headers .= "X-AntiAbuse: This header was added to track abuse, please include it with any abuse report\r\n";
    $headers .= "X-AntiAbuse: Primary hostname - inapayments.com\r\n";
    $headers .= "X-AntiAbuse: Original sender - $email\r\n";
    $headers .= "Precedence: bulk\r\n";
    $headers .= "List-Unsubscribe: <mailto:unsubscribe@inapayments.com>\r\n";
    $headers .= "Feedback-ID: contact-form:inapayments.com\r\n";

    // Email subject for admin notification
    $adminSubject = "New Contact Form Submission from $fullName";

    // Email body for admin notification
    $adminBody = "
    <html>
    <head>
        <title>New Contact Form Submission</title>
    </head>
    <body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #232222;'>New Contact Form Submission</h2>
            <table style='width: 100%; border-collapse: collapse;'>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Name:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>$fullName</td>
                </tr>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Email:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>$email</td>
                </tr>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Phone:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>$phoneNumber</td>
                </tr>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Country:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>$country</td>
                </tr>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Message:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>$message</td>
                </tr>
                <tr>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'><strong>Submitted:</strong></td>
                    <td style='padding: 10px; border-bottom: 1px solid #ddd;'>" . date('Y-m-d H:i:s') . "</td>
                </tr>
            </table>
        </div>
    </body>
    </html>
    ";

    // Send email to all recipients
    $adminEmailSent = false;
    $emailErrors = [];
    
    foreach ($recipients as $recipient) {
        error_log("Attempting to send email to: $recipient");
        error_log("Subject: $adminSubject");
        error_log("Headers: $headers");
        
        $result = mail($recipient, $adminSubject, $adminBody, $headers);
        
        if ($result) {
            $adminEmailSent = true;
            error_log("✅ Email sent successfully to: $recipient");
        } else {
            $emailErrors[] = "Failed to send to: $recipient";
            error_log("❌ Failed to send email to: $recipient");
            error_log("PHP mail() error: " . error_get_last()['message'] ?? 'Unknown error');
        }
    }

    // Auto-reply to customer
    $autoReplySubject = "Thank you for reaching out - ina Payments";
    
    $autoReplyBody = "
    <html>
    <head>
        <title>Thank you for reaching out</title>
    </head>
    <body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <p>Hello $fullName,</p>
            
            <p>Thank you for reaching out.</p>
            
            <p>We appreciate your interest in our solutions. We are currently reviewing your inquiry and we will get back to you shortly.</p>
            
            <p>Thank you for considering ina Payments. We look forward to helping your business with secure, seamless, and innovative payment solutions.</p>
            
            <p>Regards,</p>
            
            <p><strong>Shreya Venkatesh</strong><br>
            Head of Business Development<br>
            Mobile: +91 8867544977<br>
            Website: <a href='https://www.inapayments.com'>www.inapayments.com</a></p>
        </div>
    </body>
    </html>
    ";

    $autoReplyHeaders = "From: ina Payments <noreply@inapayments.com>\r\n";
    $autoReplyHeaders .= "Reply-To: Shreya@inapayments.com\r\n";
    $autoReplyHeaders .= "Return-Path: noreply@inapayments.com\r\n";
    $autoReplyHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
    $autoReplyHeaders .= "MIME-Version: 1.0\r\n";
    $autoReplyHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    $autoReplyHeaders .= "X-Priority: 3\r\n";
    $autoReplyHeaders .= "X-MSMail-Priority: Normal\r\n";
    $autoReplyHeaders .= "Date: " . date('r') . "\r\n";
    $autoReplyHeaders .= "Message-ID: <" . md5(uniqid(time())) . "@inapayments.com>\r\n";
    $autoReplyHeaders .= "X-Authenticated-Sender: inapayments.com\r\n";
    $autoReplyHeaders .= "X-AntiAbuse: This header was added to track abuse, please include it with any abuse report\r\n";
    $autoReplyHeaders .= "X-AntiAbuse: Primary hostname - inapayments.com\r\n";
    $autoReplyHeaders .= "X-AntiAbuse: Original sender - $email\r\n";
    $autoReplyHeaders .= "Precedence: bulk\r\n";
    $autoReplyHeaders .= "List-Unsubscribe: <mailto:unsubscribe@inapayments.com>\r\n";
    $autoReplyHeaders .= "Feedback-ID: auto-reply:inapayments.com\r\n";

    error_log("Sending auto-reply to: $email");
    $autoReplySent = mail($email, $autoReplySubject, $autoReplyBody, $autoReplyHeaders);
    error_log("Auto-reply result: " . ($autoReplySent ? 'SUCCESS' : 'FAILED'));
    
    if (!$autoReplySent) {
        $emailErrors[] = "Failed to send auto-reply to: $email";
    }

    if ($adminEmailSent && $autoReplySent) {
        echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
    } else {
        $errorMessage = 'Failed to send email';
        if (!empty($emailErrors)) {
            $errorMessage .= ': ' . implode(', ', $emailErrors);
        }
        echo json_encode(['success' => false, 'message' => $errorMessage]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
