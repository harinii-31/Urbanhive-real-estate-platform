<?php
session_start(); // Start the session to store login details

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Database connection
$servername = "localhost";
$username = "root";  
$password = "";     
$dbname = "urbanhive_db"; 
$port = 3306;  

$conn = new mysqli($servername, $username, $password, $dbname, $port);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = trim($_POST['name']);
    $role = trim($_POST['role']);
    $password = trim($_POST['password']);

    // Check for empty fields
    if (empty($name) || empty($role) || empty($password)) {
        die("Error: All fields are required.");
    }

    // Use prepared statement to retrieve user data
    $stmt = $conn->prepare("SELECT password FROM user_table WHERE name = ? AND role = ?");
    $stmt->bind_param("ss", $name, $role);
    $stmt->execute();
    $stmt->store_result();

    // If user exists, verify password
    if ($stmt->num_rows > 0) {
        $stmt->bind_result($hashed_password);
        $stmt->fetch();

        if (password_verify($password, $hashed_password)) {
            $_SESSION['user'] = $name; // Store username in session
            $_SESSION['role'] = $role; // Store role in session
            echo "Login successful! Welcome, " . htmlspecialchars($name);
            header("Location: homepage.html"); // Redirect to dashboard
            exit();
        } else {
            echo "Error: Incorrect password.";
        }
    } else {
        echo "Error: User not found.";
    }

    $stmt->close();
}

$conn->close();
?>
