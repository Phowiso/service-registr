const express = require('express');
const path = require('path');
const { registerUser } = require('./controllers/authController');
const { getUsers } = require('./data/users');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.post('/api/register', registerUser);

app.get('/api/users', (req, res) => {
  const users = getUsers().map(({ password, ...safeUser }) => safeUser);
  res.json({
    success: true,
    users,
  });
});

module.exports = app;
