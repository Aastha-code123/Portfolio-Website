<?php
$con = mysqli_connect("localhost", "root", "", "portfoliodata");

if (!$con) {
    die("Database Connection Failed: " . mysqli_connect_error());
}

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO contacts (name, email, message) 
        VALUES ('$name', '$email', '$message')";

if (mysqli_query($con, $sql)) {
    echo "Data Inserted Successfully";
} else {
    echo "Insert Error: " . mysqli_error($con);
}

mysqli_close($con);
?>