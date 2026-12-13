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

$customer_name = $_POST['customer_name'];
$customer_phone = $_POST['customer_phone'];
$customer_address = $_POST['customer_address'];
$total = (int)$_POST['total'];
$items = json_decode($_POST['items'], true);

$stmt = $conn->prepare("INSERT INTO transactions (customer_name, customer_phone, customer_address, total) VALUES (?, ?, ?, ?)");
$stmt->bind_param("sssi", $customer_name, $customer_phone, $customer_address, $total);

if ($stmt->execute()) {
  $txId = $conn->insert_id;

  if (is_array($items)) {
    $itemStmt = $conn->prepare("INSERT INTO transaction_items (transaction_id, product_id, product_name, sellPrice, quantity) VALUES (?, ?, ?, ?, ?)");
    $stockStmt = $conn->prepare("UPDATE products SET stock = stock - ? WHERE id=?");

    foreach ($items as $item) {
      $pId = (int)$item['product_id'];
      $pName = $item['product_name'];
      $sellPrice = (int)$item['sellPrice'];
      $qty = (int)$item['quantity'];

      $itemStmt->bind_param("iisii", $txId, $pId, $pName, $sellPrice, $qty);
      $itemStmt->execute();

      $stockStmt->bind_param("ii", $qty, $pId);
      $stockStmt->execute();
    }

    $itemStmt->close();
    $stockStmt->close();
  }

  $arr = ["result" => "success", "id" => (string)$txId];
} else {
  $arr = ["result" => "error", "message" => "Gagal menyimpan transaksi"];
}

echo json_encode($arr);
$stmt->close();
$conn->close();
?>
