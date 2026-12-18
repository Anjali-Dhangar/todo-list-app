
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

let taskInput = document.getElementById('task-input');
let addTaskBtn = document.getElementById('add-task-btn');
let tasksContainer = document.getElementById('tasks-container');
let emptyState = document.getElementById('empty-state');

let tasks = [];

try {
    let savedTasks = JSON.parse(localStorage.getItem('tasks'));

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }

} catch (error) {
    tasks = [];
}

addTaskBtn.addEventListener('click', function () {

    let taskText = taskInput.value.trim();

    if (taskText !== '') {

        let newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);

        localStorage.setItem('tasks', JSON.stringify(tasks));

        displayTasks();

        taskInput.value = '';

    } else {
        alert('Please enter a task.');
    }

});
taskInput.addEventListener('keydown', function (e) {

    if (e.key === 'Enter') {
        addTaskBtn.click();
    }
});

let clearAllBtn = document.getElementById('clear-all-btn');
clearAllBtn.addEventListener('click', function () {

    tasks = [];

    localStorage.setItem('tasks', JSON.stringify(tasks));

    displayTasks();

});
let filterBTn = document.querySelectorAll('.filter-btn');

function applyFilter() {

    let taskItems = tasksContainer.querySelectorAll('.task-item');

    taskItems.forEach(function (taskItem) {

        let isCompleted = taskItem.querySelector('span').classList.contains('completed');

        applyFilter();

    });
}

filterBTn.forEach(function (btn) {

    btn.addEventListener('click', function () {

        filterBTn.forEach(function (button) {
            button.classList.remove('active');
        });

        btn.classList.add('active');

        applyFilter();

    });

});

let totalCount = document.getElementById('total-count');
let completedCount = document.getElementById('completed-count');
let pendingCount = document.getElementById('pending-count');

function updateTaskCount() {
    let total = tasksContainer.querySelectorAll('.task-item').length;
    let completed = tasksContainer.querySelectorAll('.completed').length;
    let pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

function displayTasks() {

    let oldTasks = tasksContainer.querySelectorAll('.task-item');

    oldTasks.forEach(function (task) {
        task.remove();
    });

    tasks.forEach(function (task) {

        let taskItem = document.createElement('div');
        taskItem.classList.add('task-item');
        taskItem.classList.add('justify-content-between', 'align-items-center', 'p-2', 'mb-2', 'border', 'rounded');
        taskItem.setAttribute('data-aos', 'fade-up');
        taskItem.innerHTML = `
        <span></span>
        <div>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;
        let taskTextElement = taskItem.querySelector('span');
        taskTextElement.textContent = task.text;

        if (task.completed) {
            taskTextElement.classList.add('completed');
        }
        taskTextElement.addEventListener('click', function () {

            task.completed = !task.completed;

            taskTextElement.classList.toggle('completed');

            localStorage.setItem('tasks', JSON.stringify(tasks));

            let activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

            if (activeFilter === 'all') {
                taskItem.style.display = 'flex';
            } else if (activeFilter === 'completed' && task.completed) {
                taskItem.style.display = 'flex';
            } else if (activeFilter === 'pending' && !task.completed) {
                taskItem.style.display = 'flex';
            } else {
                taskItem.style.display = 'none';
            }

            updateTaskCount();

        });

        let editBtn = taskItem.querySelector('.edit-btn');

        editBtn.addEventListener('click', function () {

            let newTaskText = prompt('Edit your task:', task.text);

            if (newTaskText !== null && newTaskText.trim() !== '') {
                task.text = newTaskText.trim();

                localStorage.setItem('tasks', JSON.stringify(tasks));

                displayTasks();
            }

        });


        let deleteBtn = taskItem.querySelector('.delete-btn');

        deleteBtn.addEventListener('click', function () {

            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            localStorage.setItem('tasks', JSON.stringify(tasks));

            displayTasks();

        });
        let activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

        if (activeFilter === 'completed' && !task.completed) {
            taskItem.style.display = 'none';
        } else if (activeFilter === 'pending' && task.completed) {
            taskItem.style.display = 'none';
        }
        tasksContainer.appendChild(taskItem);
        AOS.refreshHard();

    });

    if (tasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    updateTaskCount();
}
displayTasks();
