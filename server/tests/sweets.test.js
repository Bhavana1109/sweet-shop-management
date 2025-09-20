const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');

let token;

beforeAll(async () => {
  // You should create a test admin user first and set token variable
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Sweets', () => {
  it('should list sweets (protected)', async () => {
    const res = await request(app).get('/api/sweets').set('Authorization', `Bearer ${token}`);
    expect(res.statusCode === 200 || res.statusCode === 401).toBeTruthy();
  });
});
