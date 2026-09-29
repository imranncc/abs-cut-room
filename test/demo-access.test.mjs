import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('the practice pages do not load the private invitation client', () => {
  for (const file of ['index.html', 'owner.html', 'app.js', 'demo.js', 'owner.js']) {
    const source = readFileSync(new URL('../public/' + file, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /location\.hash|invitation-link|\.enc\.json|storage\.js|config\.json/);
  }
});
