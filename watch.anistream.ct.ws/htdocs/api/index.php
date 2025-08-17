<?php
error_reporting(E_ALL);
ini_set('display_errors', 1); 
require("connectdatabase.php");

include 'database.php';
include 'classifyRequest.php';
include 'executeRequest.php';

$crudeUrl = $_SERVER["REQUEST_URI"];
$trimmedUrl = trim($crudeUrl, "/");
$managedUrl = parse_url($trimmedUrl);
$pathUrl = isset($managedUrl["path"]) ? $managedUrl["path"] : '';
$paths = explode("/", $pathUrl);

if (count($paths) >= 3) {
    $database = "if0_37744723_".$paths[2];
    $table = $paths[3];
    $column = isset($paths[4]) ? $paths[4] : null;
} else {
    echo json_encode(["error"=>"Missing parameters"]);
    exit;
}

$query = $_SERVER["QUERY_STRING"];
parse_str($query, $params);

$method=$_SERVER['REQUEST_METHOD'];

$pdo = new Database("sql107.infinityfree.com", "if0_37744723", "idkWTFisGOINGon", $database);
$redirect = new executeRequest($pdo);
$process = new classifyRequest($redirect);

$process->handleRequest($method, $table, $column, $params);
?>
