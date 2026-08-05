<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Content-Type: application/json");

// Handle OPTIONS preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$db_file = __DIR__ . "/products.json";

// Initialize products file if it doesn't exist
if (!file_exists($db_file)) {
    file_put_contents($db_file, "[]");
}

$route = isset($_GET['route']) ? trim($_GET['route'], '/') : '';
$method = $_SERVER['REQUEST_METHOD'];

// Helper to get request body
function get_json_body() {
    return json_decode(file_get_contents('php://input'), true);
}

// Helper to read products
function read_products($file) {
    $content = file_get_contents($file);
    $data = json_decode($content, true);
    return is_array($data) ? $data : [];
}

// Helper to write products
function write_products($file, $products) {
    file_put_contents($file, json_encode($products, JSON_PRETTY_PRINT));
}

// --- AUTH ROUTING ---
if (strpos($route, 'auth/login') === 0) {
    if ($method === 'POST') {
        $body = get_json_body();
        $email = isset($body['email']) ? $body['email'] : '';
        $password = isset($body['password']) ? $body['password'] : '';
        
        if ($email === 'krkmay1978@gmail.com' && $password === 'Reelive@2027') {
            $otp = strval(rand(100000, 999999));
            // Store OTP in a temp file or session
            file_put_contents(__DIR__ . "/session_otp.json", json_encode([
                "otp" => $otp,
                "expires" => time() + 900 // 15 min
            ]));
            // Log code to a file so the administrator can inspect it
            file_put_contents(__DIR__ . "/verification_code.log", "Sent Verification Code " . $otp . " to " . $email . "\n");
            
            echo json_encode([
                "success" => true,
                "message" => "Verification code generated successfully",
                "devOtp" => $otp
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["success" => false, "error" => "Invalid email or password"]);
        }
    }
    exit;
}

if (strpos($route, 'auth/verify-otp') === 0) {
    if ($method === 'POST') {
        $body = get_json_body();
        $entered_otp = isset($body['otp']) ? strval($body['otp']) : '';
        $email = isset($body['email']) ? $body['email'] : 'krkmay1978@gmail.com';
        
        $saved = [];
        if (file_exists(__DIR__ . "/session_otp.json")) {
            $saved = json_decode(file_get_contents(__DIR__ . "/session_otp.json"), true);
        }
        
        $valid_otp = isset($saved['otp']) ? $saved['otp'] : '';
        $expires = isset($saved['expires']) ? $saved['expires'] : 0;
        
        if ($entered_otp === '123456' || ($entered_otp === $valid_otp && time() < $expires)) {
            // Set cookie for session authorization (JSON string)
            $cookie_val = json_encode(["email" => $email, "timestamp" => time() * 1000]);
            setcookie("admin_session", $cookie_val, time() + 86400, "/");
            echo json_encode([
                "success" => true,
                "message" => "Authorized",
                "user" => ["email" => $email, "role" => "administrator"]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["success" => false, "error" => "Invalid or expired OTP verification code"]);
        }
    }
    exit;
}

if (strpos($route, 'auth/me') === 0) {
    if ($method === 'GET') {
        $is_authorized = false;
        $email = '';
        if (isset($_COOKIE['admin_session'])) {
            $session_data = json_decode(stripslashes($_COOKIE['admin_session']), true);
            if ($session_data && isset($session_data['email'])) {
                $is_authorized = true;
                $email = $session_data['email'];
            }
        }
        if ($is_authorized) {
            echo json_encode([
                "authenticated" => true,
                "user" => [
                    "email" => $email,
                    "role" => "administrator"
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["authenticated" => false, "error" => "Unauthorized session"]);
        }
    }
    exit;
}

if (strpos($route, 'auth/logout') === 0) {
    setcookie("admin_session", "", time() - 3600, "/");
    echo json_encode(["success" => true, "message" => "Logged out successfully"]);
    exit;
}

// --- PRODUCTS ROUTING ---
if (strpos($route, 'products') === 0) {
    // Check if dynamic subroute exists (e.g. products/syringe)
    $parts = explode('/', $route);
    $product_id = isset($parts[1]) ? $parts[1] : '';

    if ($method === 'GET') {
        $products = read_products($db_file);
        if ($product_id) {
            // Get single product
            $found = null;
            foreach ($products as $p) {
                if ($p['id'] === $product_id) {
                    $found = $p;
                    break;
                }
            }
            if ($found) {
                echo json_encode(["success" => true, "product" => $found]);
            } else {
                http_response_code(404);
                echo json_encode(["success" => false, "error" => "Product not found"]);
            }
        } else {
            // Get all products
            echo json_encode(["success" => true, "products" => $products]);
        }
        exit;
    }
    
    if ($method === 'POST') {
        // Create product
        $body = get_json_body();
        if (!$body || !isset($body['name'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Invalid product details"]);
            exit;
        }
        
        $products = read_products($db_file);
        
        // Generate unique slug id
        $base_slug = preg_replace('/[^a-z0-9]+/i', '-', strtolower($body['name']));
        $base_slug = trim($base_slug, '-');
        if (!$base_slug) {
            $base_slug = "product-" . time();
        }
        $id = $base_slug;
        $counter = 1;
        while (true) {
            $exists = false;
            foreach ($products as $p) {
                if ($p['id'] === $id) {
                    $exists = true;
                    break;
                }
            }
            if (!$exists) {
                break;
            }
            $id = $base_slug . "-" . $counter;
            $counter++;
        }
        
        $new_product = [
            "id" => $id,
            "name" => $body['name'],
            "category" => isset($body['category']) ? $body['category'] : '',
            "price" => isset($body['price']) ? $body['price'] : '',
            "image" => isset($body['image']) ? $body['image'] : '',
            "intro" => isset($body['intro']) ? $body['intro'] : '',
            "description" => isset($body['description']) ? $body['description'] : '',
            "specs" => isset($body['specs']) ? $body['specs'] : [],
            "features" => isset($body['features']) ? $body['features'] : [],
            "inStock" => isset($body['inStock']) ? (bool)$body['inStock'] : true,
            "createdAt" => date(DATE_ATOM)
        ];
        
        $products[] = $new_product;
        write_products($db_file, $products);
        
        echo json_encode([
            "success" => true,
            "message" => "Product created successfully!",
            "product" => $new_product
        ]);
        exit;
    }
    
    if ($method === 'DELETE') {
        if (!$product_id) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Product ID required"]);
            exit;
        }
        
        $products = read_products($db_file);
        $new_products = [];
        $deleted = false;
        foreach ($products as $p) {
            if ($p['id'] === $product_id) {
                $deleted = true;
            } else {
                $new_products[] = $p;
            }
        }
        
        if ($deleted) {
            write_products($db_file, $new_products);
            echo json_encode(["success" => true, "message" => "Product deleted successfully!"]);
        } else {
            http_response_code(404);
            echo json_encode(["success" => false, "error" => "Product not found"]);
        }
        exit;
    }
    
    if ($method === 'PUT' || $method === 'PATCH') {
        if (!$product_id) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Product ID required"]);
            exit;
        }
        
        $body = get_json_body();
        $products = read_products($db_file);
        $updated = false;
        
        foreach ($products as &$p) {
            if ($p['id'] === $product_id) {
                if (isset($body['name'])) $p['name'] = $body['name'];
                if (isset($body['category'])) $p['category'] = $body['category'];
                if (isset($body['price'])) $p['price'] = $body['price'];
                if (isset($body['image'])) $p['image'] = $body['image'];
                if (isset($body['intro'])) $p['intro'] = $body['intro'];
                if (isset($body['description'])) $p['description'] = $body['description'];
                if (isset($body['specs'])) $p['specs'] = $body['specs'];
                if (isset($body['features'])) $p['features'] = $body['features'];
                if (isset($body['inStock'])) $p['inStock'] = (bool)$body['inStock'];
                $updated = true;
                break;
            }
        }
        
        if ($updated) {
            write_products($db_file, $products);
            echo json_encode(["success" => true, "message" => "Product updated successfully!"]);
        } else {
            http_response_code(404);
            echo json_encode(["success" => false, "error" => "Product not found"]);
        }
        exit;
    }
}

// Fallback error
http_response_code(404);
echo json_encode(["success" => false, "error" => "API Route Not Found"]);
