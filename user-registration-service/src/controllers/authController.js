const { createUser } = require('../services/userService');

function registerUser(req, res) {
  const result = createUser(req.body);

  if (!result.success) {
    const hasDuplicateError = result.errors.includes('Пользователь с таким email уже существует');

    return res.status(hasDuplicateError ? 409 : 400).json({
      success: false,
      errors: result.errors,
    });
  }

  return res.status(201).json({
    success: true,
    message: 'Пользователь успешно зарегистрирован',
    user: result.user,
  });
}

module.exports = {
  registerUser,
};
