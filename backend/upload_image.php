<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
$base64Image = $_POST['base64'];
if (strpos($base64Image, ';') !== false) {
  list($type, $base64Image) = explode(';', $base64Image);
}
if (strpos($base64Image, ',') !== false) {
  list(, $base64Image) = explode(',', $base64Image);
}
$imageData = base64_decode($base64Image);
$safeName = preg_replace('/[^a-zA-Z0-9_\-]/', '_', $_POST['name']);
$filename = $safeName . '_' . time() . '.png';
$savePath = 'images/';
if (!file_exists($savePath)) {
  mkdir($savePath, 0777, true);
}
try {
  file_put_contents($savePath . $filename, $imageData);
  echo json_encode(array("result" => "success", "filename" => $filename));
} catch (Exception $e) {
  echo json_encode(array("result" => "fail", "error" => $e->getMessage()));
}
?>
