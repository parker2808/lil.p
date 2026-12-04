import assert from 'node:assert/strict';
import { test } from 'node:test';

import { shouldReadTrackedFile } from './check-content.mjs';

test('shouldReadTrackedFile skips symbolic links', () => {
  assert.equal(shouldReadTrackedFile({ isSymbolicLink: () => true }), false);
  assert.equal(shouldReadTrackedFile({ isSymbolicLink: () => false }), true);
});
