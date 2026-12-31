
function addTask() {
  const input = document.getElementById('taskInput');
  const task = input.value.trim();

  if (!task) return;

  fetch('http://13.201.69.141/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: task })
  })
  .then(res => res.json())
  .then(data => {
    input.value = '';
    fetchTasks();
  })
  .catch(error => console.error('Error adding task:', error));
}

function fetchTasks() {
  fetch('http://13.201.69.141/tasks')
    .then(res => res.json())
    .then(tasks => {
      const list = document.getElementById('taskList');
      list.innerHTML = '';

      tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.title;
        list.appendChild(li);
      });
    })
    .catch(error => console.error('Error fetching tasks:', error));
}

document.addEventListener('DOMContentLoaded', fetchTasks);
