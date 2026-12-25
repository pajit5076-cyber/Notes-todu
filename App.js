const tabBtns = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.app-section');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach((b) => b.classList.remove('active'));
    sections.forEach((s) => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

const STORAGE_KEYS = {
  notes: 'app_notes_v1',
  todos: 'app_todos_v1',
};

let notes = JSON.parse(localStorage.getItem(STORAGE_KEYS.notes) || '[]');
let todos = JSON.parse(localStorage.getItem(STORAGE_KEYS.todos) || '[]');

function saveData() {
  localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
}

function renderNotes() {
  const list = document.getElementById('notes-list');
  if (!list) return;
  list.innerHTML = '';

  notes.forEach((note, index) => {
    const li = document.createElement('li');
    li.className = 'list-item';
    li.innerHTML = `
      <div class="item-content">
        <h3>${escapeHtml(note.title || 'Untitled')}</h3>
        <p>${escapeHtml(note.body || '')}</p>
      </div>
      <button class="delete-btn" type="button" onclick="deleteNote(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function renderTodos() {
  const list = document.getElementById('todo-list');
  if (!list) return;
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = `list-item todo-item ${todo.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})" />
      <span>${escapeHtml(todo.text)}</span>
      <button class="delete-btn" type="button" onclick="deleteTodo(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function addNote() {
  const titleInput = document.getElementById('note-title');
  const bodyInput = document.getElementById('note-body');
  const title = titleInput?.value.trim() || '';
  const body = bodyInput?.value.trim() || '';

  if (!title && !body) return;
  notes.unshift({ title, body });
  saveData();
  renderNotes();

  if (titleInput) titleInput.value = '';
  if (bodyInput) bodyInput.value = '';
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input?.value.trim() || '';
  if (!text) return;

  todos.unshift({ text, completed: false });
  saveData();
  renderTodos();
  if (input) input.value = '';
}

function toggleTodo(index) {
  if (!todos[index]) return;
  todos[index].completed = !todos[index].completed;
  saveData();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveData();
  renderTodos();
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveData();
  renderNotes();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

window.addNote = addNote;
window.addTodo = addTodo;
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
window.deleteNote = deleteNote;

renderNotes();
renderTodos();
