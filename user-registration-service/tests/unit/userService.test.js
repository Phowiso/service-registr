const { clearUsers, getUsers } = require('../../src/data/users');
const {
  normalizeEmail,
  findUserByEmail,
  createUser,
} = require('../../src/services/userService');

describe('User service unit tests', () => {
  beforeEach(() => {
    clearUsers();
  });

  test('9. normalizeEmail должен приводить email к нижнему регистру и удалять пробелы', () => {
    expect(normalizeEmail('  Student@Example.COM  ')).toBe('student@example.com');
  });

  test('10. createUser должен успешно создавать пользователя с корректными данными', () => {
    const result = createUser({
      name: 'Мария',
      email: 'maria@example.com',
      password: 'qwerty1',
    });

    expect(result.success).toBe(true);
    expect(result.user).toMatchObject({
      id: 1,
      name: 'Мария',
      email: 'maria@example.com',
    });
    expect(getUsers()).toHaveLength(1);
  });

  test('11. findUserByEmail должен находить пользователя независимо от регистра email', () => {
    createUser({
      name: 'Олег',
      email: 'oleg@example.com',
      password: 'qwerty1',
    });

    const foundUser = findUserByEmail('OLEG@EXAMPLE.COM');
    expect(foundUser).toBeDefined();
    expect(foundUser.name).toBe('Олег');
  });

  test('12. createUser не должен создавать пользователя с дублирующимся email', () => {
    createUser({
      name: 'Олег',
      email: 'oleg@example.com',
      password: 'qwerty1',
    });

    const duplicateResult = createUser({
      name: 'Другой Олег',
      email: 'OLEG@example.com',
      password: '1234567',
    });

    expect(duplicateResult).toEqual({
      success: false,
      errors: ['Пользователь с таким email уже существует'],
    });
    expect(getUsers()).toHaveLength(1);
  });
});
