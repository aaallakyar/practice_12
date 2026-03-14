document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('clickButton');
    const counterDisplay = document.getElementById('counterDisplay');
    
    let count = 0;
    button.addEventListener('click', function() {
        count = count + 1;
        
        counterDisplay.textContent = count;
        
        console.log('Счётчик:', count);
    });
});