<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    header('Content-Type: application/json');

    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = trim($_POST["message"]);

    if (empty($name) OR empty($message) OR !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Please check your inputs."]);
        exit;
    }

    // UPDATE THIS TO YOUR EMAIL
    $recipient = "mstphbtldj@gmail.com"; 
    $subject = "Portfolio Contact from $name";
    $content = "Name: $name\nEmail: $email\n\nMessage:\n$message\n";
    $headers = "From: $name <$email>";

    if (mail($recipient, $subject, $content, $headers)) {
        http_response_code(200);
        echo json_encode(["success" => true, "message" => "Message sent successfully!"]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Server error. Try again later."]);
    }
} else {
    http_response_code(403);
    echo json_encode(["success" => false, "message" => "Forbidden"]);
}
?>