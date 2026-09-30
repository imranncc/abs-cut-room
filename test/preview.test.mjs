import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {preview} from '../scripts/serve.mjs';

test('only demo assets are available through the preview', async t => {
  const server = preview().listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const get = path => fetch('http://127.0.0.1:' + server.address().port + '/' + path);
  for (const file of ['', 'activities.json', 'responses.json', 'owner.html', 'demo.js']) {
    assert.equal((await get(file)).status, 200);
  }
  for (const file of ['config.json', 'sketch.enc.json', 'essays.enc.json', 'storage.js', '.env']) {
    assert.equal((await get(file)).status, 404);
  }
});
