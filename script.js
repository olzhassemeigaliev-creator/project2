// Добавляем класс locked при загрузке, чтобы нельзя было скроллить
document.body.classList.add('locked');

function checkAccess() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('userpass').value;
    const error = document.getElementById('error-msg');

    // Укажите здесь ваш логин и пароль
    if (user === "Olzhas" && pass === "1234567") {
        // Убираем блокировку
        document.getElementById('lock-screen').style.display = 'none';
        
        // Убираем размытие и включаем скролл
        document.getElementById('resume-content').classList.remove('blurred');
        document.body.classList.remove('locked');
    } else {
        // Показываем ошибку
        error.style.display = 'block';
        alert("Доступ запрещен!");
    }
}


// Находим поле ввода пароля по его ID
const passwordInput = document.getElementById('userpass');

// Добавляем событие "keyup" (когда клавиша отпущена)
passwordInput.addEventListener("keyup", function(event) {
    // Проверяем, была ли нажата клавиша Enter
    if (event.key === "Enter") {
        // Отменяем стандартное действие (если нужно) и вызываем твою функцию
        event.preventDefault();
        checkAccess();
    }
});


document.getElementById('username').addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        checkAccess();
    }
});



function updateDateTime() {
    const now = new Date();
    
    // Форматируем дату (ДД.ММ.ГГГГ)
    const date = now.toLocaleDateString('ru-RU');
    
    // Форматируем время (ЧЧ:ММ)
    const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    // Находим элементы на странице и заменяем их текст
    // Убедись, что у твоих тегов с датой и временем есть такие ID
    document.getElementById('current-date').innerText = date + ' г.';
    document.getElementById('current-time').innerText = time;
}

// Запускаем функцию сразу и обновляем каждую минуту
setInterval(updateDateTime, 1000);
updateDateTime();


// 67. Исправлено: ищем кнопку 'unlock-btn'
document.getElementById('unlock-btn').addEventListener('click', function() {
    
    // 69. Получаем значения из полей (ID совпадают с твоим HTML)
    const loginInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('userpass').value;

    // 74. Проверка данных
    if (loginInput === 'Olzhas' && passwordInput === '1234567') {
        // Скрываем форму и фон блокировки
        document.querySelector('.login-box').style.display = 'none';
        document.getElementById('lock-screen').style.display = 'none';
        
        // Убираем размытие с контента (если есть класс blurred)
        document.getElementById('resume-content').classList.remove('blurred');
    } else {
        // Если данные неверны
        const errorMsg = document.getElementById('error-msg');
        errorMsg.innerText = 'Неверный логин или пароль!';
        errorMsg.style.display = 'block';
    }
});