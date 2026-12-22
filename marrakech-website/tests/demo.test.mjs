import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Pages assets resolve under the repository URL and use simulated bookings', () => {
  const root = new URL('../../docs/', import.meta.url);
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g)].map(m => m[1]);
  assert.ok(assets.some(a => a.endsWith('.css')));
  const scripts = [];
  for (const asset of assets) {
    assert.match(asset, /^\.\/assets\/[\w.-]+$/);
    const data = readFileSync(new URL(asset, root), 'utf8');
    assert.ok(data.length);
    if (asset.endsWith('.js')) scripts.push(data);
  }
  const bundle = scripts.join('\n');
  assert.match(bundle, /Forms are simulated/);
  assert.doesNotMatch(bundle, /\/api\/(cafe-reservations|apartment-bookings)/);
});
