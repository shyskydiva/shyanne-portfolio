<?php
/* =========================================================
   Contact form endpoint — POST /api/contact.php

   1. Checks the message (required fields, valid email, sane lengths)
   2. Saves it to the MySQL `messages` table (the backup)
   3. Emails it to you (how you actually read messages)

   Expects JSON from the Contact page: { name, email, topic, message, website }
   Replies with JSON: { ok: true } or { ok: false, error: "..." }

   Settings (database login, email addresses) live in config.php,
   which is gitignored and blocked from the web by .htaccess.
   ========================================================= */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

/** Send a JSON reply and stop. */
function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

// Must match TOPICS in src/pages/Contact.jsx
const TOPICS = ['A full-time role', 'A project collaboration', 'Just saying hi', 'Something else'];

// ---------- 1. Only accept POST ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// ---------- Load settings ----------
$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    error_log('contact.php: config.php is missing');
    respond(500, ['ok' => false, 'error' => 'The form is not set up yet.']);
}
$config = require $configFile;

// ---------- Read the JSON body (capped at 20 KB) ----------
$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid request.']);
}

// Honeypot: real visitors never see the "website" field, so only bots fill it.
// Pretend it worked so the bot moves on, but save and send nothing.
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

// ---------- 2. Check the fields ----------
$name    = trim((string) ($data['name'] ?? ''));
$email   = trim((string) ($data['email'] ?? ''));
$topic   = trim((string) ($data['topic'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));

$errors = [];
if ($name === '' || mb_strlen($name) > 100) {
    $errors[] = 'Please enter your name (up to 100 characters).';
}
// filter_var also rejects line breaks, which keeps the email headers safe
if (mb_strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $errors[] = 'Please enter a valid email address.';
}
if (!in_array($topic, TOPICS, true)) {
    $errors[] = 'Please pick a topic.';
}
if ($message === '' || mb_strlen($message) > 5000) {
    $errors[] = 'Please enter a message (up to 5000 characters).';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => implode(' ', $errors)]);
}

// ---------- 3. Save to MySQL ----------
try {
    $pdo = new PDO(
        "mysql:host={$config['db_host']};dbname={$config['db_name']};charset=utf8mb4",
        $config['db_user'],
        $config['db_pass'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES => false, // real prepared statements
        ]
    );
    // Placeholders (?) keep user input from ever being run as SQL
    $statement = $pdo->prepare('INSERT INTO messages (name, email, topic, message) VALUES (?, ?, ?, ?)');
    $statement->execute([$name, $email, $topic, $message]);
} catch (PDOException $e) {
    error_log('contact.php: database error: ' . $e->getMessage()); // details go to the server log, not the visitor
    respond(500, ['ok' => false, 'error' => 'Could not save your message.']);
}

// ---------- 4. Email it to you ----------
// The message is already saved, so a failed email is logged but still counts as sent.
$subject = mb_encode_mimeheader("New portfolio message: {$topic}", 'UTF-8');
$body = "Name: {$name}\nEmail: {$email}\nTopic: {$topic}\n\n{$message}\n";
$headers = [
    'From' => $config['mail_from'], // must be an address on your GoDaddy domain
    'Reply-To' => $email,           // hitting Reply in your inbox answers the visitor
    'Content-Type' => 'text/plain; charset=UTF-8',
];
if (!mail($config['mail_to'], $subject, $body, $headers)) {
    error_log('contact.php: mail() failed; the message is still saved in the database');
}

respond(200, ['ok' => true]);
