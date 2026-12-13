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

$sql = "SELECT * FROM transactions ORDER BY id DESC";
$result = $conn->query($sql);
$data = array();

if ($result && $result->num_rows > 0) {
  $itemStmt = $conn->prepare("SELECT product_id, product_name, sellPrice, quantity FROM transaction_items WHERE transaction_id=?");

  while ($row = $result->fetch_assoc()) {
    $txId = (int)$row['id'];
    $itemStmt->bind_param("i", $txId);
    $itemStmt->execute();
    $itemResult = $itemStmt->get_result();

    $items = array();
    while ($itemRow = $itemResult->fetch_assoc()) {
      $items[] = array(
        "product_id" => (string)$itemRow['product_id'],
        "product_name" => $itemRow['product_name'],
        "sellPrice" => (int)$itemRow['sellPrice'],
        "quantity" => (int)$itemRow['quantity']
      );
    }

    $data[] = array(
      "id" => (string)$row['id'],
      "date" => $row['date'],
      "total" => (int)$row['total'],
      "customer" => array(
        "name" => $row['customer_name'],
        "phone" => $row['customer_phone'],
        "address" => $row['customer_address']
      ),
      "items" => $items
    );
  }
  $itemStmt->close();
}

echo json_encode($data);
$conn->close();
?>
