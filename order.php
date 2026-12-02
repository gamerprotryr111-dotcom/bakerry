<?php
// Куда слать заказы. Заполни то, чем пользуешься; пустое поле = этот канал выключен.
// MAX: токен бота берётся на business.max.ru, chat_id см. инструкцию.
const MAX_TOKEN   = 'ТОКЕН_БОТА_MAX';
const MAX_CHAT_ID = 'ID_ЧАТА_MAX';
// Telegram (необязательно, как запасной канал): токен от @BotFather
const TG_TOKEN = '';
const TG_CHAT  = '';

header('Content-Type: application/json; charset=utf-8');
$d = json_decode(file_get_contents('php://input'), true);

// Проверки: поле-ловушка для ботов, согласие на данные, обязательные поля
if (!is_array($d) || !empty($d['website']) || empty($d['consent']) || empty($d['name'])
    || empty($d['phone']) || empty($d['items']) || !is_array($d['items'])) {
    http_response_code(400);
    exit('{"ok":false}');
}

$e = function ($s) { return mb_substr(trim((string)$s), 0, 400); };

$t = "🧁 Новый заказ\n\n";
foreach (array_slice($d['items'], 0, 50) as $i) {
    $t .= '• ' . $e($i['n'] ?? '') . ' — ' . $e($i['q'] ?? '') . "\n";
}
$t .= "\nСумма (предварительно): " . (int)($d['total'] ?? 0) . " ₽\n";
$t .= 'Имя: ' . $e($d['name']) . "\n";
$t .= 'Телефон: ' . $e($d['phone']) . "\n";
$t .= 'Дата: ' . $e($d['date'] ?? '') . "\n";
$t .= 'Получение: ' . $e($d['delivery'] ?? '');
if (!empty($d['address'])) { $t .= ', ' . $e($d['address']); }
$t .= "\n";
if (!empty($d['comment'])) { $t .= 'Комментарий: ' . $e($d['comment']) . "\n"; }

function send($url, $body, $headers = []) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10,
    ]);
    $r = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return $r !== false && $code == 200;
}

$ok = false;
if (MAX_TOKEN !== '' && strpos(MAX_TOKEN, 'ТОКЕН') === false) {
    $ok = send('https://botapi.max.ru/messages?access_token=' . urlencode(MAX_TOKEN) . '&chat_id=' . urlencode(MAX_CHAT_ID),
        json_encode(['text' => $t], JSON_UNESCAPED_UNICODE), ['Content-Type: application/json']) || $ok;
}
if (TG_TOKEN !== '') {
    $ok = send('https://api.telegram.org/bot' . TG_TOKEN . '/sendMessage',
        ['chat_id' => TG_CHAT, 'text' => $t]) || $ok;
}

if (!$ok) { http_response_code(502); exit('{"ok":false}'); }
echo '{"ok":true}';
