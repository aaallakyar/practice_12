document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('themeToggle');
    const body = document.body;
    
    // Переменная для отслеживания текущей темы
    let isDarkTheme = false;
    
    toggleButton.addEventListener('click', function() {
        if (!isDarkTheme) {
            // Включаем тёмную тему
            body.style.backgroundColor = '#333';
            body.style.color = '#fff';
            toggleButton.textContent = 'Светлая тема';
            isDarkTheme = true;
            console.log('Тёмная тема включена');
        } else {
            // Включаем светлую тему
            body.style.backgroundColor = ''; // Возвращаем цвет по умолчанию
            body.style.color = ''; // Возвращаем цвет по умолчанию
            toggleButton.textContent = 'Сменить тему';
            isDarkTheme = false;
            console.log('Светлая тема включена');
        }
    });
});