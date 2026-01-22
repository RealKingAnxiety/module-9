<?php
require "db.php";

$email = $_POST["email"] ?? "";
$password = $_POST["password"] ?? "";

if (!$email || !$password) {
    die("Email and password are required.");
}

/* Check if email already exists */
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);

if ($stmt->fetch()) {
    echo "<p style='color:red;'>Error: An account with this email already exists.</p>";
    exit;
}

/* Hash password */
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

/* Insert user */
$stmt = $pdo->prepare(
    "INSERT INTO users (email, password) VALUES (?, ?)"
);
$stmt->execute([$email, $hashedPassword]);

$newUserId = $pdo->lastInsertId();

echo "<p style='color:green;'>Success! Account created with ID: $newUserId</p>";
