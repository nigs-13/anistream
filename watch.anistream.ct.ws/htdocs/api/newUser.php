<?php
    error_reporting(E_ALL);
    ini_set('display_errors', 1); 

    $crudeUrl = $_SERVER["REQUEST_URI"];
    $trimmedUrl = trim($crudeUrl, "/");
    $managedUrl = parse_url($trimmedUrl);
    $pathUrl = isset($managedUrl["path"]) ? $managedUrl["path"] : '';
    $paths = explode("/", $pathUrl);

    $username=$paths[2];

    $sname="sql107.infinityfree.com";
    $uname="if0_37744723";
    $password="idkWTFisGOINGon";
    $database="if0_37744723_testusers";

    $conn=mysqli_connect($sname,$uname,$password,$database);

    if(!$conn)
    {
        echo json_encode(["error"=>"Error Creating New User"]);
        exit;
    }

    $query = "CREATE TABLE $username (
        animeid int PRIMARY KEY,
        status VARCHAR(255) NOT NULL,
        created_at DATE DEFAULT (CURRENT_DATE)
    )";

    if(mysqli_query($conn,$query))
    {
        echo json_encode(["status"=>"User successfully added"]);
        exit;
    }
    else
    {
        echo json_encode(["error"=>"Error Creating New User"]);
        exit;
    }
?>