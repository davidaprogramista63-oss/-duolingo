// Инициализация Google Sign-In
function initializeGoogleSignIn() {
    google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleCredentialResponse,
        auto_select: false,
        cancel_on_tap_outside: false
    });
    
    // Отображаем кнопку входа
    google.accounts.id.renderButton(
        document.getElementById('google-signin-button'),
        { 
            theme: 'filled_blue', 
            size: 'large',
            width: '400',
            text: 'signin_with',
            shape: 'pill'
        }
    );
    
    // Также можно предложить "One Tap" вход
    // google.accounts.id.prompt();
}

// Обработка ответа от Google
function handleCredentialResponse(response) {
    // Отправляем credential на ваш сервер для проверки
    // Это пример клиентской обработки
    const responsePayload = parseJwt(response.credential);
    
    console.log('ID: ' + responsePayload.sub);
    console.log('Full Name: ' + responsePayload.name);
    console.log('Given Name: ' + responsePayload.given_name);
    console.log('Family Name: ' + responsePayload.family_name);
    console.log('Image URL: ' + responsePayload.picture);
    console.log('Email: ' + responsePayload.email);
    
    // Отображаем информацию о пользователе
    document.getElementById('user-pic').src = responsePayload.picture;
    document.getElementById('user-name').textContent = responsePayload.name;
    document.getElementById('user-email').textContent = responsePayload.email;
    document.getElementById('user-info').style.display = 'block';
    
    // Здесь вы должны отправить данные на сервер для создания сессии
    // sendDataToServer(response.credential);
}

// Вспомогательная функция для разбора JWT
function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    return JSON.parse(jsonPayload);
}

// Выход из системы
document.getElementById('signout-button').addEventListener('click', function() {
    google.accounts.id.disableAutoSelect();
    document.getElementById('user-info').style.display = 'none';
    
    // Здесь вы должны также очистить сессию на сервере
    // logoutFromServer();
    
    // Перезагружаем страницу для сброса состояния
    window.location.reload();
});

// Инициализируем Google Sign-In при загрузке страницы
window.onload = initializeGoogleSignIn;