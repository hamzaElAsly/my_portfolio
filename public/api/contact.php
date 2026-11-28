<?php
declare(strict_types=1);

namespace PortfolioContact;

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

function logPrivate(string $message): void
{
    $logPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.contact-errors.log';
    $documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
    $logDirectory = realpath(dirname($logPath));
    if ($documentRoot !== '' && ($logDirectory === false
        || str_starts_with($logDirectory . DIRECTORY_SEPARATOR, rtrim($documentRoot, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR))) {
        error_log('Portfolio contact private logging is unavailable.');
        return;
    }
    $written = @file_put_contents($logPath, gmdate('c') . ' ' . $message . PHP_EOL, FILE_APPEND | LOCK_EX);
    if ($written === false) {
        error_log('Portfolio contact private logging is unavailable.');
        return;
    }
    if (DIRECTORY_SEPARATOR === '/') {
        @chmod($logPath, 0600);
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method !== 'POST') {
    header('Allow: POST');
    reply(405, ['success' => false, 'error' => 'method_not_allowed']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower((string) preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
$allowedOrigin = rtrim(trim((string) (getenv('CONTACT_ALLOWED_ORIGIN') ?: '')), '/');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $originAllowed = $allowedOrigin !== ''
        ? hash_equals($allowedOrigin, rtrim($origin, '/'))
        : ($originHost !== '' && hash_equals($host, $originHost));
    if (!$originAllowed) {
        reply(403, ['success' => false, 'error' => 'origin_not_allowed']);
    }
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
    reply(415, ['success' => false, 'error' => 'json_required']);
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 16384) {
    reply(413, ['success' => false, 'error' => 'request_too_large']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    reply(400, ['success' => false, 'error' => 'invalid_json']);
}

if (field($data['website'] ?? null) !== '') {
    reply(422, ['success' => false, 'error' => 'validation_failed']);
}

$name = field($data['name'] ?? null);
$email = field($data['email'] ?? null);
$subject = field($data['subject'] ?? null);
$message = field($data['message'] ?? null);
$length = static fn(string $value): int => function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
$hasHeaderBreak = static fn(string $value): bool => preg_match('/[\r\n\x00]/', $value) === 1;

if ($length($name) < 2 || $length($name) > 100 || $hasHeaderBreak($name)
    || $length($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false || $hasHeaderBreak($email)
    || $length($subject) < 3 || $length($subject) > 150 || $hasHeaderBreak($subject)
    || $length($message) < 10 || $length($message) > 5000) {
    reply(422, ['success' => false, 'error' => 'validation_failed']);
}

$rateLimitDir = trim((string) (getenv('CONTACT_RATE_LIMIT_DIR') ?: ''));
if ($rateLimitDir === '') {
    $rateLimitDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.contact-rate-limits';
}
if (!is_dir($rateLimitDir) && !@mkdir($rateLimitDir, 0700, true) && !is_dir($rateLimitDir)) {
    logPrivate('Rate-limit storage is unavailable.');
    reply(503, ['success' => false, 'error' => 'rate_limit_unavailable']);
}
$documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
$resolvedRateLimitDir = realpath($rateLimitDir);
if ($resolvedRateLimitDir === false || ($documentRoot !== ''
    && str_starts_with($resolvedRateLimitDir . DIRECTORY_SEPARATOR, rtrim($documentRoot, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR))) {
    logPrivate('Rate-limit storage must be outside the document root.');
    reply(503, ['success' => false, 'error' => 'rate_limit_unavailable']);
}
if (DIRECTORY_SEPARATOR === '/') {
    @chmod($resolvedRateLimitDir, 0700);
}
$limitFile = rtrim($resolvedRateLimitDir, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR
    . hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.json';
$limitHandle = @fopen($limitFile, 'c+');
if (!$limitHandle || !flock($limitHandle, LOCK_EX)) {
    if (is_resource($limitHandle)) fclose($limitHandle);
    logPrivate('Rate-limit storage is unavailable.');
    reply(503, ['success' => false, 'error' => 'rate_limit_unavailable']);
}
if (DIRECTORY_SEPARATOR === '/') {
    @chmod($limitFile, 0600);
}
rewind($limitHandle);
$hits = json_decode(stream_get_contents($limitHandle) ?: '[]', true);
$hits = is_array($hits) ? $hits : [];
$now = time();
$hits = array_values(array_filter($hits, static fn($time): bool => is_int($time) && $time > $now - 3600));
if (count($hits) >= 5) {
    flock($limitHandle, LOCK_UN);
    fclose($limitHandle);
    reply(429, ['success' => false, 'error' => 'rate_limited']);
}
$hits[] = $now;
rewind($limitHandle);
ftruncate($limitHandle, 0);
if (fwrite($limitHandle, json_encode($hits)) === false || !fflush($limitHandle)) {
    flock($limitHandle, LOCK_UN);
    fclose($limitHandle);
    logPrivate('Rate-limit storage is unavailable.');
    reply(503, ['success' => false, 'error' => 'rate_limit_unavailable']);
}
flock($limitHandle, LOCK_UN);
fclose($limitHandle);

$fromEmail = trim((string) (getenv('CONTACT_FROM_EMAIL') ?: 'contact@marocautomation.com'));
if (filter_var($fromEmail, FILTER_VALIDATE_EMAIL) === false || $hasHeaderBreak($fromEmail)) {
    logPrivate('Sender configuration is invalid.');
    reply(503, ['success' => false, 'error' => 'mail_not_configured']);
}

$encodedSubject = '=?UTF-8?B?' . base64_encode('[Portfolio] ' . $subject) . '?=';
$headers = [
    'From' => $fromEmail,
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
];
$headerLines = [];
foreach ($headers as $key => $value) {
    $headerLines[] = $key . ': ' . $value;
}
$body = "Nouveau message depuis le portfolio\n\n"
    . "Nom : {$name}\nEmail : {$email}\nSujet : {$subject}\n\nMessage :\n{$message}\n";

$mailAccepted = @mail('hamzaelasly01@gmail.com', $encodedSubject, $body, implode("\r\n", $headerLines));
if ($mailAccepted !== true) {
    logPrivate('mail() did not accept the message.');
    reply(502, ['success' => false, 'error' => 'mail_failed']);
}
reply(200, ['success' => true]);
