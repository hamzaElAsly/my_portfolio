<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function field(mixed $value): string
{
    return is_string($value) ? trim($value) : '';
}

function envValue(string $name, string $fallback = ''): string
{
    global $contactConfig;
    $value = getenv($name);
    if ($value === false || trim($value) === '') {
        $value = $contactConfig[$name] ?? $fallback;
    }
    return is_string($value) ? trim($value) : $fallback;
}

$contactConfig = [];
$configFile = envValue('CONTACT_CONFIG_FILE');
if ($configFile === '') {
    $configFile = dirname(__DIR__, 2) . '/contact-config.php';
} elseif (!str_starts_with($configFile, '/') && preg_match('/^[A-Za-z]:[\\\\\/]/', $configFile) !== 1) {
    $configFile = dirname(__DIR__, 2) . '/' . $configFile;
}
if (is_file($configFile)) {
    try {
        $loadedConfig = require $configFile;
        if (is_array($loadedConfig)) {
            $contactConfig = $loadedConfig;
        }
    } catch (Throwable $error) {
        error_log('Portfolio contact configuration could not be loaded.');
    }
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$allowedOrigin = rtrim(envValue('CONTACT_ALLOWED_ORIGIN'), '/');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $hostName = strtolower((string) preg_replace('/:\\d+$/', '', $host));
    $originAllowed = $allowedOrigin !== ''
        ? hash_equals($allowedOrigin, rtrim($origin, '/'))
        : ($originHost !== '' && hash_equals($hostName, $originHost));
    if (!$originAllowed) {
        reply(403, ['ok' => false, 'error' => 'origin_not_allowed']);
    }
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Headers: Content-Type');
    header('Vary: Origin');
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method === 'OPTIONS' && $allowedOrigin !== '' && $origin !== '') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Allow: POST, OPTIONS');
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    header('Allow: POST' . ($allowedOrigin !== '' ? ', OPTIONS' : ''));
    reply(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
    reply(415, ['ok' => false, 'error' => 'json_required']);
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 16384) {
    reply(413, ['ok' => false, 'error' => 'request_too_large']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    reply(400, ['ok' => false, 'error' => 'invalid_json']);
}

if (field($data['website'] ?? null) !== '') {
    reply(200, ['ok' => true]);
}

$name = field($data['name'] ?? null);
$email = field($data['email'] ?? null);
$subject = field($data['subject'] ?? null);
$message = field($data['message'] ?? null);
$length = static fn(string $value): int => function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
$hasHeaderBreak = static fn(string $value): bool => preg_match('/[\\r\\n\\x00]/', $value) === 1;

if ($length($name) < 2 || $length($name) > 100 || $hasHeaderBreak($name)
    || $length($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false || $hasHeaderBreak($email)
    || $length($subject) < 3 || $length($subject) > 150 || $hasHeaderBreak($subject)
    || $length($message) < 10 || $length($message) > 5000) {
    reply(422, ['ok' => false, 'error' => 'validation_failed']);
}

$limitDir = envValue('CONTACT_RATE_LIMIT_DIR', sys_get_temp_dir() . '/hea-contact-limits');
if (!is_dir($limitDir) && !@mkdir($limitDir, 0700, true) && !is_dir($limitDir)) {
    reply(503, ['ok' => false, 'error' => 'rate_limit_unavailable']);
}
$limitFile = $limitDir . '/' . hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.json';
$limitHandle = @fopen($limitFile, 'c+');
if (!$limitHandle || !flock($limitHandle, LOCK_EX)) {
    if (is_resource($limitHandle)) fclose($limitHandle);
    reply(503, ['ok' => false, 'error' => 'rate_limit_unavailable']);
}
rewind($limitHandle);
$hits = json_decode(stream_get_contents($limitHandle) ?: '[]', true);
$hits = is_array($hits) ? $hits : [];
$now = time();
$hits = array_values(array_filter($hits, static fn($time): bool => is_int($time) && $time > $now - 3600));
if (count($hits) >= 5) {
    flock($limitHandle, LOCK_UN);
    fclose($limitHandle);
    reply(429, ['ok' => false, 'error' => 'rate_limited']);
}
$hits[] = $now;
rewind($limitHandle);
ftruncate($limitHandle, 0);
if (fwrite($limitHandle, json_encode($hits)) === false || !fflush($limitHandle)) {
    flock($limitHandle, LOCK_UN);
    fclose($limitHandle);
    reply(503, ['ok' => false, 'error' => 'rate_limit_unavailable']);
}
flock($limitHandle, LOCK_UN);
fclose($limitHandle);

$autoload = __DIR__ . '/vendor/autoload.php';
$smtpHost = envValue('SMTP_HOST');
$smtpPort = (int) envValue('SMTP_PORT', '587');
$smtpUsername = envValue('SMTP_USERNAME');
$smtpPassword = envValue('SMTP_PASSWORD');
$fromEmail = envValue('SMTP_FROM_EMAIL', $smtpUsername);
$fromName = envValue('SMTP_FROM_NAME', 'Hamza El Asly Portfolio');
if (!is_file($autoload) || $smtpHost === '' || $smtpUsername === '' || $smtpPassword === ''
    || $smtpPort < 1 || $smtpPort > 65535 || filter_var($fromEmail, FILTER_VALIDATE_EMAIL) === false) {
    reply(503, ['ok' => false, 'error' => 'mail_not_configured']);
}

require $autoload;

try {
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUsername;
    $mail->Password = $smtpPassword;
    $mail->SMTPSecure = $smtpPort === 465
        ? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $smtpPort;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($fromEmail, $fromName);
    $mail->addAddress('hamzaelasly01@gmail.com');
    $mail->addReplyTo($email, $name);

    $mail->Subject = '[Portfolio] Nouveau message : ' . $subject;
    $mail->isHTML(true);
    $escape = static fn(string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $mail->Body = '<!doctype html><html lang="fr"><body style="margin:0;background:#f4f6f4;color:#172018;font:16px/1.6 Arial,sans-serif;padding:24px">'
        . '<main style="max-width:640px;margin:auto;background:#fff;border:1px solid #dce4dc;border-radius:12px;padding:28px">'
        . '<h1 style="font-size:20px;margin:0 0 20px;color:#173d27">Nouveau message depuis le portfolio</h1>'
        . '<p><strong>Nom :</strong> ' . $escape($name) . '</p>'
        . '<p><strong>Email :</strong> ' . $escape($email) . '</p>'
        . '<p><strong>Sujet :</strong> ' . $escape($subject) . '</p>'
        . '<p><strong>Message :</strong><br>' . nl2br($escape($message), false) . '</p>'
        . '<p style="border-top:1px solid #dce4dc;padding-top:16px;color:#526052">Source : Portfolio Hamza El Asly</p>'
        . '</main></body></html>';
    $mail->AltBody = "Nom : {$name}\nEmail : {$email}\nSujet : {$subject}\n\nMessage :\n{$message}\n\nSource : Portfolio Hamza El Asly";
    $mail->send();
    reply(200, ['ok' => true]);
} catch (Throwable $error) {
    error_log('Portfolio contact delivery failed: ' . $error->getMessage());
    reply(500, ['ok' => false, 'error' => 'send_failed']);
}
