let todos = [], filter = 'all';

const input = document.getElementById('new-todo');
const list = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');

input.addEventListener('keypress', e => {
  if (e.key === 'Enter' && input.value.trim()) {
    todos.push({ text: input.value.trim(), completed: false });
    input.value = '';
    render();
  }
});

function render() {
  list.innerHTML = '';
  todos
    .filter(t => filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true)
    .forEach((t, i) => {
      const li = document.createElement('li');
      li.draggable = true;
      if (t.completed) li.classList.add('completed');

      li.innerHTML = `
        <input type="checkbox" ${t.completed ? 'checked' : ''}>
        <span>${t.text}</span>
        <button>✖</button>
      `;

      li.querySelector('input').addEventListener('change', () => toggle(i));
      li.querySelector('button').addEventListener('click', () => remove(i));

      li.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', i));
      li.addEventListener('dragover', e => e.preventDefault());
      li.addEventListener('drop', e => {
        const from = e.dataTransfer.getData('text/plain');
        todos.splice(i, 0, todos.splice(from, 1)[0]);
        render();
      });

      list.appendChild(li);
    });

  itemsLeft.textContent = `${todos.filter(t => !t.completed).length} items left`;
}

const toggle = i => (todos[i].completed = !todos[i].completed, render());
const remove = i => (todos.splice(i, 1), render());
const filterTodos = f => (filter = f, render());
const clearCompleted = () => (todos = todos.filter(t => !t.completed), render());

render();
