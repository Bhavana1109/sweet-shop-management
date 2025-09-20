const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');
const User = require('./../src/models/User');

beforeAll(async () => {
  // Make sure tests use a test DB; set MONGODB_URI in environment to point to test DB
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth', () => {
  const testEmail = 'testuser@example.com';
  it('should register a new user', async () => {
    await User.deleteOne({ email: testEmail });
    const res = await request(app).post('/api/auth/register').send({ name: 'Test', email: testEmail, password: 'pass1234' });
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('should login', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: testEmail, password: 'pass1234' });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
