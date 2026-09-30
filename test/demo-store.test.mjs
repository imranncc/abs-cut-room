import test from 'node:test';
import assert from 'node:assert/strict';
import {demoStore} from '../public/demo-store.js';

function setup() {
  const rows = new Map([['unrelated', 'leave alone']]);
  const store = demoStore({
    get length() { return rows.size; },
    key: i => [...rows.keys()][i],
    getItem: k => rows.get(k),
    setItem: (k, v) => rows.set(k, v),
    removeItem: k => rows.delete(k)
  });
  return {store, rows};
}

test('aliases reopen only their own local feedback', () => {
  const {store} = setup();
  store.save({name: 'Blue', notebook: 'Add a concrete example'});
  assert.equal(store.open(' blue ').notebook, 'Add a concrete example');
  assert.equal(store.open('Green'), null);
  assert.equal(store.reviews().length, 1);
});

test('clearing the demo preserves other browser data', () => {
  const {store, rows} = setup();
  store.save({name: 'Blue'});
  store.save({name: 'Green'});
  store.clear();
  assert.deepEqual([...rows.keys()], ['unrelated']);
});
