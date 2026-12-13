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

$sql = "SELECT * FROM products ORDER BY id DESC";
$result = $conn->query($sql);
$data = array();
if ($result && $result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    $row['id'] = (string)$row['id'];
    $row['stock'] = (int)$row['stock'];
    $row['buyPrice'] = (int)$row['buyPrice'];
    $row['sellPrice'] = (int)$row['sellPrice'];
    $data[] = $row;
  }
}
echo json_encode($data);
$conn->close();
?>
