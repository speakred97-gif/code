const STORAGE_KEY = 'pixel_cyberpunk_todos_v1';

/** @type {{ id: string; title: string; completed: boolean; }[]} */
let todos = [];

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    todos = raw ? JSON.parse(raw) : [];
  } catch (e) {
    todos = [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function render() {
  const list = document.getElementById('todo-list');
  const count = document.getElementById('count');
  if (!list || !count) return;

  list.innerHTML = '';
  for (const todo of todos) {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const title = document.createElement('div');
    title.className = 'title' + (todo.completed ? ' completed' : '');
    title.textContent = todo.title;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.setAttribute('aria-label', '删除');
    del.textContent = '×';
    del.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(title);
    li.appendChild(del);
    list.appendChild(li);
  }

  const active = todos.filter(t => !t.completed).length;
  const totalText = `${active} 个任务`;
  count.textContent = totalText;
}

function addTodo(title) {
  const clean = (title || '').trim();
  if (!clean) return;
  todos.unshift({ id: uid(), title: clean, completed: false });
  saveTodos();
  render();
}

function toggleTodo(id) {
  const idx = todos.findIndex(t => t.id === id);
  if (idx !== -1) {
    todos[idx].completed = !todos[idx].completed;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  saveTodos();
  render();
}

function bindUI() {
  const input = document.getElementById('todo-input');
  const addBtn = document.getElementById('add-btn');
  const clearBtn = document.getElementById('clear-btn');

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        addTodo(input.value);
        input.value = '';
      }
    });
  }
  if (addBtn && input) {
    addBtn.addEventListener('click', () => {
      addTodo(input.value);
      input.value = '';
      input.focus();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', clearCompleted);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  bindUI();
  render();
});


