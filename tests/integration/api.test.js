const request = require('supertest');
const app = require('../../src/app');

describe('API Health Check', () => {
  test('GET /health should return OK', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body.status).toBe('OK');
    expect(response.body.timestamp).toBeDefined();
    expect(response.body.uptime).toBeDefined();
  });
});

describe('Token Insight API', () => {
  test('POST /api/token/:id/insight should handle invalid token', async () => {
    const response = await request(app)
      .post('/api/token/invalid-token-123/insight')
      .send({ vs_currency: 'usd' })
      .expect(404);

    expect(response.body.error).toContain('not found');
  });
});

describe('HyperLiquid PnL API', () => {
  test('GET /api/hyperliquid/:wallet/pnl should require dates', async () => {
    const response = await request(app)
      .get('/api/hyperliquid/0x1234567890123456789012345678901234567890/pnl')
      .expect(400);

    expect(response.body.error).toContain('start and end dates are required');
  });

  test('GET /api/hyperliquid/:wallet/pnl should return mock data', async () => {
    const response = await request(app)
      .get('/api/hyperliquid/0x1234567890123456789012345678901234567890/pnl')
      .query({ start: '2025-01-01', end: '2025-01-03' })
      .expect(200);

    expect(response.body.wallet).toBe('0x1234567890123456789012345678901234567890');
    expect(response.body.daily).toBeInstanceOf(Array);
    expect(response.body.summary).toBeDefined();
  });
});