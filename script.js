let tasks = [];

const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const emptyState = document.getElementById('empty-state');

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
    updateStats();
});

const renderTasks = (query = '') => {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(t =>
        t.name.toLowerCase().includes(query.toLowerCase())
    );

    if (filteredTasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';

        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;

            li.innerHTML = `
                        <div class="task-info">
                            <div class="task-text">${task.name}</div>
                        </div>
                        <div class="task-actions">
                            <button class="btn-complete" onclick="toggleTask(${index})">
                                ${task.completed ? 'Undo' : 'Complete'}
                            </button>
                            <button class="btn-delete" onclick="deleteTask(${index})">
                                Delete
                            </button>
                        </div>
                    `;
            taskList.appendChild(li);
        });
    }
};

const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    document.getElementById('total-count').textContent = total;
    document.getElementById('completed-count').textContent = completed;
};

window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
    updateStats();
};

window.deleteTask = (index) => {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks.splice(index, 1);
        renderTasks();
        updateStats();
    }
};

addBtn.addEventListener('click', () => {
    const taskName = taskInput.value.trim();
    if (taskName) {
        tasks.push({
            id: Date.now(),
            name: taskName,
            completed: false
        });
        taskInput.value = '';
        addBtn.disabled = true;
        renderTasks();
        updateStats();

        taskInput.focus();
    }
});

taskInput.addEventListener('input', () => {
    addBtn.disabled = !taskInput.value.trim();
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && taskInput.value.trim()) {
        addBtn.click();
    }
});

