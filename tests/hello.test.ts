import request from 'supertest';
import app from '../src/app';

describe('GET /api/hello', () => {
  it('should return 200 status code', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.status).toBe(200);
  });

  it('should return JSON content type', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('should return hello world message', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.body).toEqual({
      message: 'Hello World!'
    });
  });

  it('should return an object with message property', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.body).toHaveProperty('message');
    expect(typeof response.body.message).toBe('string');
  });
});
