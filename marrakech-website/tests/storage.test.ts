import test from 'node:test';
import assert from 'node:assert/strict';
import { MemStorage } from '../server/storage';

test('repeat bookings get distinct IDs and stay local to the store', async () => {
  const store = new MemStorage();
  const request = { date: '2030-04-12', time: '09:30', partySize: 2 };
  const first = await store.createCafeReservation(request);
  const second = await store.createCafeReservation(request);
  assert.notEqual(first.id, second.id);
  assert.ok(first.createdAt instanceof Date);
  assert.deepEqual(await store.getCafeReservations(), [first, second]);
  assert.deepEqual(await store.getApartmentBookings(), []);
  assert.deepEqual(await new MemStorage().getCafeReservations(), []);
});
