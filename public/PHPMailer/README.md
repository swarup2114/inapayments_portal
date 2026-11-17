# PHPMailer Installation Instructions

## Option 1: Manual Download (Recommended for this setup)

1. Download PHPMailer from: https://github.com/PHPMailer/PHPMailer/releases
2. Extract the downloaded file
3. Copy the `src` folder contents to: `public/PHPMailer/src/`
4. You should have these files:
   - `public/PHPMailer/src/Exception.php`
   - `public/PHPMailer/src/PHPMailer.php`
   - `public/PHPMailer/src/SMTP.php`

## Option 2: Using Composer (if you have PHP/Composer installed)

Run this command in the project root:
```bash
composer require phpmailer/phpmailer
```

Then update the require statements in contact.php to use Composer's autoloader:
```php
require 'vendor/autoload.php';
```

## Hostinger SMTP Configuration

Update these values in `contact.php`:

```php
$mail->Host = 'smtp.hostinger.com';
$mail->Username = 'your-email@inapayments.com';
$mail->Password = 'your-smtp-password';
```

### Getting SMTP Credentials from Hostinger:

1. Log in to Hostinger control panel
2. Go to Emails → Manage Email Accounts
3. Create or select your email account
4. Find SMTP configuration details
5. Use the SMTP password (may be different from email password)

### Common Hostinger SMTP Settings:
- **Host**: smtp.hostinger.com
- **Port**: 587 (TLS) or 465 (SSL)
- **Authentication**: Required
- **Username**: Your full email address
- **Password**: Your SMTP password

## Testing

After installation:
1. Update SMTP credentials in contact.php
2. Deploy to Hostinger
3. Test the form at: https://inapayments.com/contact-php
4. Check email delivery and error logs
