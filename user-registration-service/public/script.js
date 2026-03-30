const form = document.getElementById('registrationForm');
const messageBox = document.getElementById('message');
const usersList = document.getElementById('usersList');
const loadUsersBtn = document.getElementById('loadUsersBtn');

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
}

async function loadUsers() {
  const response = await fetch('/api/users');
  const data = await response.json();

  usersList.innerHTML = '';

  if (!data.users.length) {
    usersList.innerHTML = '<li>Пользователей пока нет</li>';
    return;
  }

  data.users.forEach((user) => {
    const li = document.createElement('li');
    li.textContent = `${user.name} — ${user.email}`;
    usersList.appendChild(li);
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    password: document.getElementById('password').value,
  };

  const response = await fetch('/api/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    showMessage(data.errors.join(', '), 'error');
    return;
  }

  showMessage(data.message, 'success');
  form.reset();
  await loadUsers();
});

loadUsersBtn.addEventListener('click', loadUsers);
window.addEventListener('DOMContentLoaded', loadUsers);
