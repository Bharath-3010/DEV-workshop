const { test } = require('node:test');
const assert = require('node:assert');
const { add, greet } = require('../app');

test('Addition should return correct result', () => {
    assert.strictEqual(add(10, 20), 30);
});

test('Greeting should return correct message', () => {
    assert.strictEqual(greet('DevOps'), 'Hello, DevOps!');
});