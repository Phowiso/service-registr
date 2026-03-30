const { getUsers } = require('../data/users');
const { validateRegistrationData } = require('../validators/userValidator');

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email);
  return getUsers().find((user) => user.email === normalizedEmail);
}

function createUser(data) {
  const errors = validateRegistrationData(data);

  if (errors.length > 0) {
    return {
      success: false,
      errors,
    };
  }

  const normalizedEmail = normalizeEmail(data.email);

  if (findUserByEmail(normalizedEmail)) {
    return {
      success: false,
      errors: ['Пользователь с таким email уже существует'],
    };
  }

  const newUser = {
    id: getUsers().length + 1,
    name: data.name.trim(),
    email: normalizedEmail,
    password: data.password,
    createdAt: new Date().toISOString(),
  };

  getUsers().push(newUser);

  return {
    success: true,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      createdAt: newUser.createdAt,
    },
  };
}

module.exports = {
  normalizeEmail,
  findUserByEmail,
  createUser,
};
