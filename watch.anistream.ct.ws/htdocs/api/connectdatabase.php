<?php
$host = "sql107.infinityfree.com";
$dbname = "if0_37744723_users";
$username = "if0_37744723";
$password = "idkWTFisGOINGon";

try {
    $dsn = "mysql:host=$host;dbname=$dbname";
    $pdo = new PDO($dsn, $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);  // Set error mode
} catch (PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>
