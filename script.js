// Application State
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Initialize App
function init() {
    renderTasks();
    taskForm.addEventListener('submit', handleAddTask);
}

// Render tasks to the DOM
function renderTasks() {
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        if (task.completed) {
            listItem.classList.add('completed');
        }

        // Create text span
        const textSpan = document.createElement('span');
        textSpan.classList.add('task-text');
        textSpan.textContent = task.text;
        // Toggle completion status on click
        textSpan.addEventListener('click', () => toggleTask(index));

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => deleteTask(index));

        // Append to list item, then to the list
        listItem.appendChild(textSpan);
        listItem.appendChild(deleteBtn);
        taskList.appendChild(listItem);
    });
}

// Add a new task
function handleAddTask(event) {
    event.preventDefault();
    const taskText = taskInput.value.trim();

    if (taskText !== '') {
        tasks.push({
            text: taskText,
            completed: false
        });
        
        saveAndRender();
        taskInput.value = '';
    }
}

// Toggle task completed state
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

// Delete a task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

// Helper to update storage and sync UI
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Start the app
init();