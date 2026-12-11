const assert = require('node:assert/strict')
const { test } = require('node:test')

test('loads the public SDK with CommonJS require', () => {
  const sdk = require('aamp-sdk')
  assert.equal(typeof sdk.AampClient, 'function')
  assert.equal(typeof sdk.parseAampHeaders, 'function')
})

test('loads the public SDK with ESM import', async () => {
  const sdk = await import('aamp-sdk')
  assert.equal(typeof sdk.AampClient, 'function')
  assert.equal(typeof sdk.parseAampHeaders, 'function')
})
