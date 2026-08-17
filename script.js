const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');

const tasks = [
  { text: 'Estudar HTML e CSS', done: false },
  { text: 'Praticar JavaScript', done: true },
  { text: 'Organizar a rotina', done: false }
];

function renderTasks() {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty-state';
    emptyItem.textContent = 'Nenhuma tarefa adicionada ainda.';
    taskList.appendChild(emptyItem);
    return;
  }

  tasks.forEach((task, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'task-item';

    const taskContent = document.createElement('div');
    taskContent.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', `Marcar tarefa ${task.text}`);
    checkbox.addEventListener('change', () => toggleTask(index));

    const text = document.createElement('span');
    text.className = `task-text ${task.done ? 'done' : ''}`;
    text.textContent = task.text;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = `task-action ${task.done ? 'task-action--desmarcar' : ''}`;
    toggleButton.textContent = task.done ? 'Desmarcar' : 'Concluir';
    toggleButton.addEventListener('click', () => toggleTask(index));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'task-action delete';
    deleteButton.textContent = 'Excluir';
    deleteButton.addEventListener('click', () => deleteTask(index));

    taskContent.appendChild(checkbox);
    taskContent.appendChild(text);
    actions.appendChild(toggleButton);
    actions.appendChild(deleteButton);
    listItem.appendChild(taskContent);
    listItem.appendChild(actions);
    taskList.appendChild(listItem);
  });
}

function addTask(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (!taskText) {
    taskInput.focus();
    return;
  }

  tasks.push({
    text: taskText,
    done: false
  });

  taskInput.value = '';
  taskInput.focus();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

taskForm.addEventListener('submit', addTask);
renderTasks();
