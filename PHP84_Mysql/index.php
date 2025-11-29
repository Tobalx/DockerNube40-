<?php

$host = getenv('DB_HOST');
$user = getenv('DB_USER');
$pass = getenv('DB_PASS');
$dbname = getenv('DB_NAME');

$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die("Error de conexion: " . $conn->connect_error);
}

echo "<h2>Conexion a MySQL exitosa</h2>";

$conn->close();

// Mostrar archivo html
echo "<hr>";
echo file_get_contents("views/index.html");
?>
