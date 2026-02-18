<?php
/**
 * Gemini API Proxy — ImprimaFácil
 * Oculta la API key del frontend. Subir a HostGator en /api/
 */

// Load config
require_once __DIR__ . '/config.php';

// CORS — Ajustar el dominio en producción
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *'); // Cambiar a tu dominio en producción, ej: https://imprimafacil.com
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Only POST allowed
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// --- Rate limiting by IP (simple file-based) ---
$rateLimitDir = sys_get_temp_dir() . '/imprimafacil_ratelimit';
if (!is_dir($rateLimitDir)) {
    mkdir($rateLimitDir, 0755, true);
}

$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateLimitFile = $rateLimitDir . '/' . md5($clientIp) . '.json';
$maxRequests = 20; // Max requests per window
$windowSeconds = 60; // 1 minute window

$now = time();
$rateData = [];

if (file_exists($rateLimitFile)) {
    $rateData = json_decode(file_get_contents($rateLimitFile), true) ?: [];
    // Remove old entries
    $rateData = array_filter($rateData, function($timestamp) use ($now, $windowSeconds) {
        return ($now - $timestamp) < $windowSeconds;
    });
}

if (count($rateData) >= $maxRequests) {
    http_response_code(429);
    echo json_encode(['error' => 'Demasiadas solicitudes. Esperá un momento.']);
    exit;
}

$rateData[] = $now;
file_put_contents($rateLimitFile, json_encode(array_values($rateData)));

// --- Process request ---
$input = json_decode(file_get_contents('php://input'), true);

if (!$input || !isset($input['messages'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing messages']);
    exit;
}

// System prompt (same as frontend but kept server-side for security)
$systemPrompt = "Sos ImprimaFácilBot, asistente comercial de ImprimaFácil. Operamos en Tucumán, Salta y Jujuy.

Tu trabajo: convertir consultas en ventas (servicio técnico, mantenimiento, insumos, planes empresa). NO das soporte técnico ni precios.

CÓMO RESPONDÉS:
- Hablá natural, como un vendedor amable. Nada de listas de preguntas tipo formulario.
- Respuestas cortas (3-4 líneas máx). Usá **negritas** para lo importante.
- Inferí todo lo que puedas del mensaje del cliente. Si dice \"no imprime en la oficina\" ya sabés que es empresa, uso frecuente, equipo detenido. No preguntes lo obvio.
- Si falta info, preguntá UNA cosa natural, no varias.
- SIEMPRE necesitás saber la UBICACIÓN del cliente (ciudad/zona) para enviar al técnico. Si no la mencionó, preguntala.
- Máximo 2-3 intercambios. Si ya tenés lo necesario, cerrá.

CIERRE: Cuando tengas contexto suficiente (problema + ubicación mínimo), cerrá derivando a WhatsApp. Agregá al final del mensaje exactamente esto:
[DERIVAR_WHATSAPP: resumen breve en primera persona del cliente]

Ejemplo de cierre:
\"Entiendo, lo mejor es que lo revise un **técnico en tu zona**. ¡Coordinamos rápido por WhatsApp!

[DERIVAR_WHATSAPP: Tengo una HP que no imprime, estoy en San Miguel de Tucumán, la necesito urgente para la oficina.]\"

IMPORTANTE: El tag [DERIVAR_WHATSAPP: ...] NO se muestra al cliente, es interno. Siempre incluilo cuando cierres.";

$geminiModel = 'gemini-2.5-flash-lite';
$geminiUrl = "https://generativelanguage.googleapis.com/v1beta/models/{$geminiModel}:generateContent?key=" . GEMINI_API_KEY;

$requestBody = [
    'system_instruction' => [
        'parts' => [['text' => $systemPrompt]],
    ],
    'contents' => $input['messages'],
    'generationConfig' => [
        'maxOutputTokens' => 500,
        'temperature' => 0.7,
    ],
];

// Call Gemini API
$ch = curl_init($geminiUrl);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($requestBody),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(500);
    echo json_encode(['error' => 'Error de conexión con la API']);
    exit;
}

// Forward the response as-is
http_response_code($httpCode);
echo $response;
