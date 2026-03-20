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

// То же самое для поля логина, чтобы Enter работал в обоих полях
document.getElementById('username').addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        checkAccess();
    }
});