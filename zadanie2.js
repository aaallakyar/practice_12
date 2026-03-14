document.addEventListener('DOMContentLoaded', function() {
    // Находим элементы
    const nameInput = document.getElementById('nameInput');
    const greetButton = document.getElementById('greetButton');
    const output = document.getElementById('greetingOutput');
    
    greetButton.addEventListener('click', function() {
        const name = nameInput.value;
        
        if (name.trim() !== '') {
            const greeting = `Привет, ${name}!`;
            console.log(greeting);
            output.textContent = greeting;
        } else {
            alert('Пожалуйста, введите имя!');
        }
    });
    
    nameInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            greetButton.click();
        }
    });
});