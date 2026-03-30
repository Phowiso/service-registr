const {
  isValidEmail,
  isValidPassword,
  isValidName,
  validateRegistrationData,
} = require('../../src/validators/userValidator');

describe('User validator unit tests', () => {
  test('1. Должен принять корректный email как валидный класс эквивалентности', () => {
    expect(isValidEmail('student@example.com')).toBe(true);
  });

  test('2. Должен отклонить email без символа @ как невалидный класс эквивалентности', () => {
    expect(isValidEmail('studentexample.com')).toBe(false);
  });

  test('3. Должен принять пароль длиной 6 символов как граничное значение', () => {
    expect(isValidPassword('123456')).toBe(true);
  });

  test('4. Должен отклонить пароль длиной 5 символов как значение ниже границы', () => {
    expect(isValidPassword('12345')).toBe(false);
  });

  test('5. Должен принять имя длиной 2 символа как нижнюю границу', () => {
    expect(isValidName('Ан')).toBe(true);
  });

  test('6. Должен отклонить пустое имя после trim', () => {
    expect(isValidName('   ')).toBe(false);
  });

  test('7. Должен вернуть ошибку для полностью пустого объекта', () => {
    expect(validateRegistrationData({})).toEqual([
      'Имя должно содержать от 2 до 30 символов',
      'Некорректный email',
      'Пароль должен содержать от 6 до 20 символов',
    ]);
  });

  test('8. Должен вернуть только ошибку email, если остальные поля корректны', () => {
    expect(validateRegistrationData({
      name: 'Иван',
      email: 'wrong-email',
      password: '123456',
    })).toEqual(['Некорректный email']);
  });
});
