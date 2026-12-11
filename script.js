const taskForm = document.querySelector('#taskForm');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const taskCount = document.querySelector('#taskCount');
const emptyMessage = document.querySelector('#emptyMessage');
const themeToggle = document.querySelector('#themeToggle');

let tasks = [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;
    item.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} aria-label="تحديد المهمة كمكتملة">
      <span>${task.text}</span>
      <button class="delete-button" type="button">حذف</button>
    `;

    item.querySelector('input').addEventListener('change', () => {
      task.completed = !task.completed;
      renderTasks();
    });

    item.querySelector('.delete-button').addEventListener('click', () => {
      tasks = tasks.filter((currentTask) => currentTask !== task);
      renderTasks();
    });

    taskList.appendChild(item);
  });

  emptyMessage.hidden = tasks.length > 0;
  taskCount.textContent = `${tasks.length} مهام`;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });
  taskInput.value = '';
  taskInput.focus();
  renderTasks();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

renderTasks();
