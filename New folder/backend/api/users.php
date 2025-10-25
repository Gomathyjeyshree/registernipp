<?php
require 'config.php';

// Get user ID from query string, e.g., users.php?id=1
$id = isset($_GET['id']) ? intval($_GET['id']) : null;

// ------------------- GET USERS -------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        if ($id) {
            // Get single user
            $stmt = $pdo->prepare("SELECT id, first_name, last_name, email, dob, created_at FROM users WHERE id = ?");
            $stmt->execute([$id]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($user) respond(["success" => true, "user" => $user]);
            else respond(["success" => false, "message" => "User not found"], 404);
        } else {
            // Get all users
            $stmt = $pdo->query("SELECT id, first_name, last_name, email, dob, created_at FROM users ORDER BY id DESC");
            $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
            respond(["success" => true, "users" => $users]);
        }
    } catch (PDOException $e) {
        respond(["success" => false, "message" => "Error fetching users"], 500);
    }
}

// ------------------- CREATE USER -------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $first = trim($data['firstName'] ?? '');
    $last = trim($data['lastName'] ?? '');
    $email = trim($data['email'] ?? '');
    $password = trim($data['password'] ?? '');
    $dob = trim($data['dob'] ?? '');

    $errors = [];
    if ($first === '' || strlen($first) > 50) $errors['firstName'] = "First Name is required and max 50 chars";
    if ($last === '' || strlen($last) > 50) $errors['lastName'] = "Last Name is required and max 50 chars";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = "Invalid email format";
    if (strlen($password) < 8) $errors['password'] = "Password must be at least 8 characters";
    if ($dob === '') $errors['dob'] = "Date of Birth is required";
    if (!empty($errors)) respond(["success" => false, "errors" => $errors], 422);

    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->rowCount() > 0) respond(["success" => false, "errors" => ["email" => "Email already exists"]], 409);

    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    try {
        $stmt = $pdo->prepare("INSERT INTO users (first_name, last_name, email, password_hash, dob) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$first, $last, $email, $passwordHash, $dob]);
        respond(["success" => true, "message" => "User registered successfully"], 201);
    } catch (PDOException $e) {
        respond(["success" => false, "message" => "Error saving user"], 500);
    }
}

// ------------------- UPDATE USER -------------------
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    if (!$id) respond(["success" => false, "message" => "User ID is required"], 400);

    $data = json_decode(file_get_contents("php://input"), true);
    $first = trim($data['firstName'] ?? '');
    $last = trim($data['lastName'] ?? '');
    $email = trim($data['email'] ?? '');
    $dob = trim($data['dob'] ?? '');

    $errors = [];
    if ($first === '' || strlen($first) > 50) $errors['firstName'] = "First Name is required and max 50 chars";
    if ($last === '' || strlen($last) > 50) $errors['lastName'] = "Last Name is required and max 50 chars";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = "Invalid email format";
    if ($dob === '') $errors['dob'] = "Date of Birth is required";
    if (!empty($errors)) respond(["success" => false, "errors" => $errors], 422);

    // Check email not taken by other user
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND id != ?");
    $stmt->execute([$email, $id]);
    if ($stmt->rowCount() > 0) respond(["success" => false, "errors" => ["email" => "Email already exists"]], 409);

    try {
        $stmt = $pdo->prepare("UPDATE users SET first_name = ?, last_name = ?, email = ?, dob = ? WHERE id = ?");
        $stmt->execute([$first, $last, $email, $dob, $id]);
        respond(["success" => true, "message" => "User updated successfully"]);
    } catch (PDOException $e) {
        respond(["success" => false, "message" => "Error updating user"], 500);
    }
}

// ------------------- DELETE USER -------------------
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    if (!$id) respond(["success" => false, "message" => "User ID is required"], 400);

    try {
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
        $stmt->execute([$id]);
        if ($stmt->rowCount() === 0) respond(["success" => false, "message" => "User not found"], 404);
        respond(["success" => true, "message" => "User deleted successfully"]);
    } catch (PDOException $e) {
        respond(["success" => false, "message" => "Error deleting user"], 500);
    }
}

// ------------------- METHOD NOT ALLOWED -------------------
respond(["success" => false, "message" => "Method not allowed"], 405);
?>
