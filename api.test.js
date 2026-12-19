// Start the server first, then run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';

const BASE = 'http://localhost:5000/api/crops';
const send = (method, path = '', body) =>
  fetch(BASE + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });

const crop = { name: 'Test Wheat', season: 'Rabi', areaAcres: 2, sowingDate: '2026-11-01' };

test('profit is sales minus expenses', async () => {
  const { _id } = await (await send('POST', '', crop)).json();
  await send('POST', `/${_id}/expenses`, { type: 'Seeds', amount: 1000 });
  await send('POST', `/${_id}/sales`, { quantityKg: 100, pricePerKg: 30 });
  const [found] = (await (await send('GET')).json()).filter((c) => c._id === _id);
  assert.equal(found.profit, 2000);
  assert.equal((await send('DELETE', `/${_id}`)).status, 204);
});

test('rejects invalid input', async () => {
  assert.equal((await send('POST', '', { ...crop, name: '' })).status, 400);
  assert.equal((await send('POST', '', { ...crop, harvestDate: '2026-10-01' })).status, 400);
  assert.equal((await send('POST', '', { ...crop, areaAcres: -1 })).status, 400);
  assert.equal((await send('PUT', '/bad-id', {})).status, 400);
});
