document.addEventListener('DOMContentLoaded', function() {
    const square = document.getElementById('square');
    const increaseBtn = document.getElementById('increaseBtn');
    const decreaseBtn = document.getElementById('decreaseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const sizeDisplay = document.getElementById('sizeDisplay');
    
    let currentSize = 100;
    
    function updateSize(newSize) {
        if (newSize >= 20 && newSize <= 300) {
            currentSize = newSize;
            square.style.width = currentSize + 'px';
            square.style.height = currentSize + 'px';
            sizeDisplay.textContent = `Текущий размер: ${currentSize}px`;
            console.log('Размер изменён:', currentSize);
        } else if (newSize < 20) {
            alert('Минимальный размер - 20px!');
        } else if (newSize > 300) {
            alert('Максимальный размер - 300px!');
        }
    }
    
    increaseBtn.addEventListener('click', function() {
        updateSize(currentSize + 10);
    });
    
    decreaseBtn.addEventListener('click', function() {
        updateSize(currentSize - 10);
    });
    
    resetBtn.addEventListener('click', function() {
        updateSize(100);
    });
    
    square.addEventListener('wheel', function(event) {
        event.preventDefault(); 
        if (event.deltaY < 0) {
            updateSize(currentSize + 10);
        } else {
            updateSize(currentSize - 10);
        }
    });
});