<?php
/**
 * Contact form handler.
 * Receives a JSON POST from the React contact page and emails the enquiry.
 */

// ---- Settings ----------------------------------------------------------
const ENQUIRY_TO = 'paprintersofficial@gmail.com'; // where enquiries are sent

// Sender address. Leave empty to send as no-reply@<your website's domain>.
// Don't put the Gmail address here: Gmail spam-folders or rejects mail that
// claims to be from gmail.com but is sent by your web host.
const ENQUIRY_FROM = '';
// ------------------------------------------------------------------------

function sender_address(): string
{
    if (ENQUIRY_FROM !== '') {
        return ENQUIRY_FROM;
    }
    $host = strtolower((string) ($_SERVER['SERVER_NAME'] ?? ''));
    $host = preg_replace('/[^a-z0-9.-]/', '', preg_replace('/^www\./', '', $host));
    return 'no-reply@' . ($host !== '' ? $host : 'localhost');
}

header('Content-Type: application/json; charset=utf-8');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid request']);
}

// Trim, strip control characters and cap the length of each field.
function field(array $data, string $key, int $max): string
{
    $value = isset($data[$key]) && is_scalar($data[$key]) ? (string) $data[$key] : '';
    $value = preg_replace('/[^\P{C}\n]/u', '', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

$name        = field($data, 'name', 120);
$mobile      = field($data, 'mobile', 30);
$email       = field($data, 'email', 160);
$productCode = field($data, 'productCode', 160);
$quantity    = field($data, 'quantity', 60);
$message     = field($data, 'message', 4000);

if ($name === '' || $mobile === '') {
    respond(422, ['ok' => false, 'error' => 'Name and mobile are required']);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Invalid email address']);
}

// Single-line fields must not carry line breaks into the email headers.
$name = str_replace(["\r", "\n"], ' ', $name);

$body = implode("\n", [
    'New enquiry from the website',
    '',
    'Name:     ' . $name,
    'Mobile:   ' . $mobile,
    'Email:    ' . ($email ?: '-'),
    'Service:  ' . ($productCode ?: 'General enquiry'),
    'Quantity: ' . ($quantity ?: '-'),
    '',
    'Message:',
    $message ?: '-',
    '',
    'Sent: ' . date('Y-m-d H:i:s'),
]);

$headers = [
    'From: PA Printers Website <' . sender_address() . '>',
    'Content-Type: text/plain; charset=UTF-8',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$subject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . $name) . '?=';

if (!mail(ENQUIRY_TO, $subject, $body, implode("\r\n", $headers))) {
    respond(500, ['ok' => false, 'error' => 'Could not send enquiry']);
}

respond(200, ['ok' => true]);
