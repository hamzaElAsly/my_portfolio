<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
function reply(int $code, array $body): never { http_response_code($code); echo json_encode($body); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST'); reply(405, ['ok'=>false,'error'=>'method_not_allowed']); }
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\\d+$/', '', $host)) reply(403, ['ok'=>false,'error'=>'origin_not_allowed']);
$raw = file_get_contents('php://input');
if (strlen($raw ?: '') > 16384) reply(413, ['ok'=>false,'error'=>'request_too_large']);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) reply(400, ['ok'=>false,'error'=>'invalid_json']);
if (!empty($data['website'])) reply(200, ['ok'=>true]);
$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$subject = trim((string)($data['subject'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
if (mb_strlen($name) < 2 || mb_strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 254 || mb_strlen($subject) < 3 || mb_strlen($subject) > 150 || mb_strlen($message) < 10 || mb_strlen($message) > 5000 || preg_match('/[\\r\\n]/', $email) || preg_match('/[\\r\\n]/', $subject) || preg_match('/[\\r\\n]/', $name)) reply(422, ['ok'=>false,'error'=>'validation_failed']);
$limitDir = sys_get_temp_dir() . '/hea-contact-limits';
if (!is_dir($limitDir) && !@mkdir($limitDir, 0700, true) && !is_dir($limitDir)) reply(503, ['ok'=>false,'error'=>'rate_limit_unavailable']);
$limitFile = $limitDir . '/' . hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.json';
$limitHandle = @fopen($limitFile, 'c+');
if (!$limitHandle) reply(503, ['ok'=>false,'error'=>'rate_limit_unavailable']);
if (!flock($limitHandle, LOCK_EX)) { fclose($limitHandle); reply(503, ['ok'=>false,'error'=>'rate_limit_unavailable']); }
rewind($limitHandle);
$storedHits = stream_get_contents($limitHandle);
$hits = json_decode($storedHits ?: '[]', true);
if (!is_array($hits)) $hits = [];
$now = time();
$hits = array_values(array_filter($hits, fn($time) => is_int($time) && $time > $now - 3600));
if (count($hits) >= 5) { flock($limitHandle, LOCK_UN); fclose($limitHandle); reply(429, ['ok'=>false,'error'=>'rate_limited']); }
$hits[] = $now;
rewind($limitHandle);
ftruncate($limitHandle, 0);
if (fwrite($limitHandle, json_encode($hits)) === false || !fflush($limitHandle)) { flock($limitHandle, LOCK_UN); fclose($limitHandle); reply(503, ['ok'=>false,'error'=>'rate_limit_unavailable']); }
flock($limitHandle, LOCK_UN);
fclose($limitHandle);
$autoload = __DIR__ . '/vendor/autoload.php';
if (!is_file($autoload)) reply(503, ['ok'=>false,'error'=>'mail_not_configured']);
require $autoload;
$smtpHost = getenv('SMTP_HOST') ?: ''; $smtpUser = getenv('SMTP_USER') ?: ''; $smtpPass = getenv('SMTP_PASS') ?: '';
$fromEmail = getenv('SMTP_FROM_EMAIL') ?: $smtpUser;
$fromName = getenv('SMTP_FROM_NAME') ?: 'Hamza El Asly Portfolio';
if (!$smtpHost || !$smtpUser || !$smtpPass || !filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) reply(503, ['ok'=>false,'error'=>'mail_not_configured']);
try {
  $mail = new PHPMailer\PHPMailer\PHPMailer(true);
  $mail->isSMTP(); $mail->Host=$smtpHost; $mail->SMTPAuth=true; $mail->Username=$smtpUser; $mail->Password=$smtpPass;
  $mail->SMTPSecure=PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS; $mail->Port=(int)(getenv('SMTP_PORT') ?: 587);
  $mail->CharSet='UTF-8'; $mail->setFrom($fromEmail, $fromName); $mail->addAddress('hamzaelasly01@gmail.com'); $mail->addReplyTo($email, $name);
  $mail->Subject='Portfolio contact: ' . $subject; $mail->Body="Name: {$name}\nEmail: {$email}\n\n{$message}"; $mail->send();
  reply(200, ['ok'=>true]);
} catch (Throwable $error) { error_log('Portfolio contact failed: ' . $error->getMessage()); reply(500, ['ok'=>false,'error'=>'send_failed']); }
