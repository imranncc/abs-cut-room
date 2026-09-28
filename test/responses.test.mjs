import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measureText} from '../public/essay-model.js';

test('each essay has its own discussion and fits its sample limit', () => {
  const {essays} = JSON.parse(readFileSync(new URL('../public/responses.json', import.meta.url)));
  assert.equal(new Set(essays.map(e => e.commentThreadId)).size, 2);
  for (const e of essays) assert.equal(measureText(e.draft, e.limit).over, false);
});
