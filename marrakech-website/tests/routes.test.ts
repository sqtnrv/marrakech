import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import { registerRoutes } from '../server/routes';

test('booking endpoints reject incomplete records and list accepted ones', async t => {
  const app = express();
  app.use(express.json());
  const server = await registerRoutes(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => { server.close(); });
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const cases = {
    'cafe-reservations': {date: '2030-04-12', time: '09:30', partySize: 2},
    'apartment-bookings': {name: 'Demo', email: 'demo@example.org', guests: 2,
      apartment: 'Suite', checkIn: '2030-04-12', checkOut: '2030-04-14'}
  };
  for (const [path, data] of Object.entries(cases)) {
    const url = 'http://127.0.0.1:' + address.port + '/api/' + path;
    const post = (body: object) => fetch(url, {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)
    });
    assert.equal((await post({})).status, 400);
    assert.deepEqual(await (await fetch(url)).json(), []);
    const response = await post(data);
    assert.equal(response.status, 200);
    const saved = await response.json();
    assert.deepEqual(saved, {...data, id: saved.id, createdAt: saved.createdAt});
    assert.deepEqual(await (await fetch(url)).json(), [saved]);
  }
});
