<?php
require 'connectdatabase.php';

if (isset($_COOKIE["username"])) {
    header('https://watch.anistream.ct.ws/anime/21');
} else {
    header("Location: loginform.html");
    exit();
}
?>
