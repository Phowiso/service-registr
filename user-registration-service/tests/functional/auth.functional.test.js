const request = require('supertest');
const app = require('../../src/app');
const { clearUsers } = require('../../src/data/users');

describe('Functional tests for registration service', () => {
  beforeEach(() => {
    clearUsers();
  });

  test('1. POST /api/register должен зарегистрировать нового пользователя', async () => {
    const response = await request(app)
      .post('/api/register')
      .send({
        name: 'Алексей',
        email: 'alex@example.com',
        password: '123456',
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Пользователь успешно зарегистрирован');
    expect(response.body.user.email).toBe('alex@example.com');
  });

  test('2. POST /api/register должен вернуть ошибку 409 при повторной регистрации одного email', async () => {
    await request(app)
      .post('/api/register')
      .send({
        name: 'Алексей',
        email: 'alex@example.com',
        password: '123456',
      });

    const duplicateResponse = await request(app)
      .post('/api/register')
      .send({
        name: 'Алексей 2',
        email: 'ALEX@example.com',
        password: '1234567',
      });

    expect(duplicateResponse.statusCode).toBe(409);
    expect(duplicateResponse.body.success).toBe(false);
    expect(duplicateResponse.body.errors).toContain('Пользователь с таким email уже существует');
  });
});
