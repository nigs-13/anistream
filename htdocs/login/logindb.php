<?php

error_reporting(E_ALL);
ini_set('display_errors', 1); 
require("connectdatabase.php");

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$email = $data['email'] ?? null;
$pw = $data['pw'] ?? null;

$query = "SELECT * FROM userinfo WHERE email=? OR username=?";
$statement=$pdo->prepare($query);
$statement->execute([$email,$email]);
$result=$statement->fetchAll(PDO::FETCH_ASSOC);

if(count($result)>0)
{
    if($result[0]["pw"]===$pw)
    {
        echo json_encode(['status'=>true,'username'=>$result[0]["username"]]);
    }
    else
    {
        echo json_encode((['status'=>false]));
    }
}
else
{
    echo json_encode(['status'=>'Record Not Found']);
}

?>