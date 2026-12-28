<?php
/**
 * Copy this file to mail-config.php and place that copy OUTSIDE the web root.
 *
 * Hostinger layout:
 *   /home/USER/domains/entangleo.com/mail-config.php   <- secrets, not public
 *   /home/USER/domains/entangleo.com/public_html/      <- Angular build
 *
 * Local layout:
 *   EntangleO/server/mail-config.php
 *
 * Use the password of the Hostinger mailbox info@entangleo.com.
 */
return [
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
    'smtp_secure' => 'ssl',
    'smtp_user' => 'info@entangleo.com',
    'smtp_pass' => 'YOUR_MAILBOX_PASSWORD',
    'from_email' => 'info@entangleo.com',
    'from_name' => 'EntangleO',
    'notify_email' => 'info@entangleo.com',
];
