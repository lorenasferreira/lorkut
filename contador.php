<?php

$host = "127.0.0.1";
$port = 8889;
$dbname = "lorkut";
$user = "root";
$pass = "root";

try {
    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8",
        $user,
        $pass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    echo "OK: Conectou!";
} catch (PDOException $e) {
    echo "ERRO: " . $e->getMessage();
}
?>
