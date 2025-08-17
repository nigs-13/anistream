<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require("connectdatabase.php");

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$name = $data['name'] ?? null;
$email = $data['email'] ?? null;
$pw = $data['pw'] ?? null;

if ($name && $email && $pw) {
} else {
    echo "Error: Missing required fields.";
}

$query = "INSERT INTO userinfo (email, username, pw) VALUES (?, ?, ?)";

try {   
    $statement = $pdo->prepare($query);
    $statement->execute([$email, $name,  $pw]);

    echo json_encode(['status'=>true]);
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
