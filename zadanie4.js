document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const todoList = document.getElementById('todoList');
    function createTaskItem(taskText) {
        const li = document.createElement('li');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', function() {
            li.remove();
            console.log('Задача удалена:', taskText);
        });
        
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);
        return li;
    }
    addButton.addEventListener('click', function() {
        const taskText = taskInput.value.trim();
        
        if (taskText !== '') {
            const newTask = createTaskItem(taskText);
            todoList.appendChild(newTask);
            taskInput.value = ''; // Очищаем поле ввода
            console.log('Задача добавлена:', taskText);
        } else {
            alert('Введите текст задачи!');
        }
    });
    
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addButton.click();
        }
    });

    const exampleTasks = ['Купить продукты', 'Сделать домашнее задание'];
    exampleTasks.forEach(task => {
        const exampleTask = createTaskItem(task);
        todoList.appendChild(exampleTask);
    });
});