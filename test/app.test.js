const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

const app = require('../index');

function request(path) {
    return new Promise((resolve, reject) => {
        const server = http.createServer(app);

        server.once('error', reject);
        server.listen(0, () => {
            const { port } = server.address();
            http.get({ hostname: '127.0.0.1', port, path }, (res) => {
                let body = '';

                res.setEncoding('utf8');
                res.on('data', (chunk) => {
                    body += chunk;
                });
                res.on('end', () => {
                    server.close(() => {
                        resolve({ res, body });
                    });
                });
            }).on('error', (error) => {
                server.close(() => reject(error));
            });
        });
    });
}

test('GET / returns the home page', async () => {
    const { res, body } = await request('/');

    assert.equal(res.statusCode, 200);
    assert.match(body, /Chào mừng bạn đến với Server chạy trên Linux!/);
});

test('GET /api/info returns JSON info', async () => {
    const { res, body } = await request('/api/info');
    const payload = JSON.parse(body);

    assert.equal(res.statusCode, 200);
    assert.equal(payload.message, 'Dữ liệu từ Linux Server');
    assert.equal(payload.status, 'Đang chạy mượt mà');
    assert.equal(payload.os, 'Ubuntu (WSL2)');
});