const request = require('supertest');
const app = require('../app');

describe('API', () => {
  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET / returns greeting', async () => {
    const res = await request(app).get('/');
    expect(res.text).toContain('Hello');
  });

  it('GET /about works', async () => {
  const res = await request(app).get('/about');
  expect(res.statusCode).toBe(200);
});
});

