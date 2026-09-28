import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createSectionModel} from '../public/review-model.js';

test('the sample keeps all six activities after a move', () => {
  const {sections} = JSON.parse(readFileSync(new URL('../public/activities.json', import.meta.url)));
  const result = createSectionModel(sections).normalize({sectionMoves: {library: 'work'}});
  assert.equal(new Set(Object.values(result.orderGen).flat()).size, 6);
  assert.ok(result.orderOtt.work.includes('library'));
});
