const add = require('./calculator');
const { test } = require('node:test');
const assert = require('node:assert/strict');

test('Addition of two numbers', () => {
    assert.equal(add(1, 2), 3);
});