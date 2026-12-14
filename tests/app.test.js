const request = require('supertest');
const app = require('../src/app');

describe('Pruebas unitarias de la API', () => {
  test('GET / debe responder con status 200 y mensaje de bienvenida', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/health debe confirmar que el servicio está saludable', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.healthy).toBe(true);
  });
});
