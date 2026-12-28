<?php

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'smtp-mail.php') {
    http_response_code(404);
    exit;
}

function smtp_expect($socket, array $codes): string
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }

    $code = (int) substr($response, 0, 3);
    if (!in_array($code, $codes, true)) {
        throw new RuntimeException('SMTP rejected the message.');
    }

    return $response;
}

function smtp_command($socket, string $command, array $codes): string
{
    fwrite($socket, $command . "\r\n");
    return smtp_expect($socket, $codes);
}

function smtp_encode_header(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

function smtp_send(array $config, string $to, string $subject, string $body, ?string $replyTo = null): void
{
    $host = $config['smtp_host'];
    $port = (int) $config['smtp_port'];
    $secure = $config['smtp_secure'] ?? 'ssl';
    $remote = ($secure === 'ssl' ? 'ssl://' : '') . $host . ':' . $port;

    $socket = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT);
    if ($socket === false) {
        throw new RuntimeException('Could not connect to the mail server.');
    }

    stream_set_timeout($socket, 20);

    try {
        smtp_expect($socket, [220]);
        smtp_command($socket, 'EHLO entangleo.com', [250]);

        if ($secure === 'tls') {
            smtp_command($socket, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('Could not start TLS.');
            }
            smtp_command($socket, 'EHLO entangleo.com', [250]);
        }

        smtp_command($socket, 'AUTH LOGIN', [334]);
        smtp_command($socket, base64_encode($config['smtp_user']), [334]);
        smtp_command($socket, base64_encode($config['smtp_pass']), [235]);

        $from = $config['from_email'];
        smtp_command($socket, 'MAIL FROM:<' . $from . '>', [250]);
        smtp_command($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        smtp_command($socket, 'DATA', [354]);

        $headers = [
            'Date: ' . date('r'),
            'From: ' . smtp_encode_header($config['from_name']) . ' <' . $from . '>',
            'To: <' . $to . '>',
            'Subject: ' . smtp_encode_header($subject),
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];

        if ($replyTo) {
            $headers[] = 'Reply-To: <' . $replyTo . '>';
        }

        $payload = implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n.", "\n..", $body);
        fwrite($socket, $payload . "\r\n.\r\n");
        smtp_expect($socket, [250]);
        smtp_command($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
}
