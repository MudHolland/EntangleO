<?php

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

require __DIR__ . '/smtp-mail.php';

function json_error(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}

function load_mail_config(): array
{
    $candidates = array_filter([
        getenv('MAIL_CONFIG_PATH') ?: null,
        dirname(__DIR__, 2) . '/mail-config.php',
        dirname(__DIR__, 3) . '/server/mail-config.php',
    ]);

    foreach ($candidates as $path) {
        if (is_readable($path)) {
            $config = require $path;
            if (is_array($config)) {
                return $config;
            }
        }
    }

    json_error(500, 'Mail is not configured.');
}

function clean_text(?string $value, int $max): string
{
    $value = trim((string) $value);
    $value = preg_replace('/\s+/u', ' ', $value) ?? '';
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    json_error(400, 'Invalid request.');
}

if (clean_text($data['website'] ?? '', 200) !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$name = clean_text($data['name'] ?? '', 120);
$email = strtolower(clean_text($data['email'] ?? '', 180));
$role = clean_text($data['role'] ?? '', 40);
$company = clean_text($data['company'] ?? '', 160);
$note = trim((string) ($data['note'] ?? ''));
$note = function_exists('mb_substr') ? mb_substr($note, 0, 4000) : substr($note, 0, 4000);

$roles = [
    'developer' => 'Developer',
    'architect' => 'Architect',
    'business' => 'Business / operations',
    'other' => 'Other',
];

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !isset($roles[$role])) {
    json_error(400, 'Please provide a name, a valid email and a role.');
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/entangleo-interest-' . hash('sha256', $ip);
$now = time();
$window = [];
if (is_readable($rateFile)) {
    $window = json_decode((string) file_get_contents($rateFile), true) ?: [];
}
$window = array_values(array_filter($window, static fn($stamp) => is_int($stamp) && $stamp > $now - 3600));
if (count($window) >= 8) {
    json_error(429, 'Too many registrations from this network. Please try later.');
}
$window[] = $now;
file_put_contents($rateFile, json_encode($window), LOCK_EX);

$config = load_mail_config();
foreach (['smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'from_email', 'from_name', 'notify_email'] as $key) {
    if (empty($config[$key]) || $config[$key] === 'YOUR_MAILBOX_PASSWORD') {
        json_error(500, 'Mail is not configured.');
    }
}

$roleLabel = $roles[$role];
$companyLine = $company !== '' ? $company : '—';
$noteLine = $note !== '' ? $note : '—';

$notifyBody = <<<TEXT
A new Pioneers Release registration was submitted on entangleo.com.

Name: {$name}
Email: {$email}
Role: {$roleLabel}
Company: {$companyLine}

How they would like to start:
{$noteLine}
TEXT;

$confirmBody = <<<TEXT
Hello {$name},

Thank you for registering interest in the EntangleO Pioneers Release.

We received:
Name: {$name}
Email: {$email}
Role: {$roleLabel}
Company: {$companyLine}

We will contact you when the Pioneers Release opens.

EntangleO
https://entangleo.com
TEXT;

try {
    smtp_send(
        $config,
        $config['notify_email'],
        'Pioneers Release registration: ' . $name,
        $notifyBody,
        $email,
    );
    smtp_send(
        $config,
        $email,
        'EntangleO Pioneers Release — interest registered',
        $confirmBody,
    );
} catch (Throwable $error) {
    json_error(502, 'Could not send the registration email.');
}

echo json_encode(['ok' => true]);
