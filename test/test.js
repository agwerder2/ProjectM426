const request = require('supertest');
const app = require('../server');

describe('API Test', () => {
    it('GET /guests', async () => {
        const res = await request(app).get('/guests');
        expect(res.statusCode).toBe(200);
    });

    it('POST /guest', async () => {
        const res = await request(app)
            .post('/guest')
            .send({ name: "Test", address: "Teststrasse" });

        expect(res.statusCode).toBe(200);
    });
});