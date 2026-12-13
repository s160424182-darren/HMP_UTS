<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
$servername = "localhost";
$username = "hybrid_160424182";
$password = "ubaya";
$dbname = "hybrid_160424182";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$stmt = $conn->prepare("SELECT * FROM products WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$data = $result->fetch_assoc();

if ($data) {
  $data['id'] = (string)$data['id'];
  $data['stock'] = (int)$data['stock'];
  $data['buyPrice'] = (int)$data['buyPrice'];
  $data['sellPrice'] = (int)$data['sellPrice'];
}

echo json_encode($data);
$stmt->close();
$conn->close();
?>
