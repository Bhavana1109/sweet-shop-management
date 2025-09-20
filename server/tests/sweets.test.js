/*const request = require('supertest');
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
});*/

const request = require("supertest");
const app = require("../index"); // your Express app
const mongoose = require("mongoose");
const Sweet = require("../models/Sweet");

beforeAll(async () => {
  // connect to test DB (use a different database!)
  await mongoose.connect(process.env.MONGODB_URI_TEST || "mongodb://127.0.0.1:27017/sweetshop_test");
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("Sweet API", () => {
  it("should create a new sweet", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .send({
        name: "Ladoo",
        category: "Indian",
        price: 20,
        quantity: 50,
      })
      .set("Authorization", `Bearer test_admin_token`);

    expect(res.statusCode).toBe(201);   // ✅ Green once working
    expect(res.body.name).toBe("Ladoo");
    expect(res.body.quantity).toBe(50);
  });

  it("should fetch all sweets", async () => {
    const res = await request(app)
      .get("/api/sweets")
      .set("Authorization", `Bearer test_admin_token`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

