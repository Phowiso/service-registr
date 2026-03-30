function isValidEmail(email) {
  if (typeof email !== 'string') {
    return false;
  }

  const normalizedEmail = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(normalizedEmail);
}

function isValidPassword(password) {
  if (typeof password !== 'string') {
    return false;
  }

  return password.length >= 6 && password.length <= 20;
}

function isValidName(name) {
  if (typeof name !== 'string') {
    return false;
  }

  const normalizedName = name.trim();
  return normalizedName.length >= 2 && normalizedName.length <= 30;
}

function validateRegistrationData(data) {
  const errors = [];

  if (!data || typeof data !== 'object') {
    return ['Данные пользователя не переданы'];
  }

  const { name, email, password } = data;

  if (!isValidName(name)) {
    errors.push('Имя должно содержать от 2 до 30 символов');
  }

  if (!isValidEmail(email)) {
    errors.push('Некорректный email');
  }

  if (!isValidPassword(password)) {
    errors.push('Пароль должен содержать от 6 до 20 символов');
  }

  return errors;
}

module.exports = {
  isValidEmail,
  isValidPassword,
  isValidName,
  validateRegistrationData,
};
