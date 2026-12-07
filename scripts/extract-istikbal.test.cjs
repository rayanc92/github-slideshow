const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const script = fs.readFileSync('scripts/extract-istikbal.browser.js', 'utf8');
async function run(responses, origin = 'https://istikbal.co.ma') {
  const calls = []; const files = [];
  const context = {
    location: { origin }, window: {}, URL, Blob, Date, Map, Set, JSON, Promise,
    confirm: () => true, console: { info() {}, warn() {} },
    setTimeout(fn, ms) { if (ms < 30000) fn(); },
    document: { createElement: () => ({ click() {} }) },
    fetch: async (url, options) => {
      calls.push({ url, options });
      const reply = responses.shift();
      if (!reply) throw new Error('Unexpected request');
      return { ok: reply.status ? reply.status === 200 : true, status: reply.status || 200,
        headers: { get: () => reply.type || 'application/json' }, text: async () => reply.body };
    },
  };
  context.URL = class extends URL { static createObjectURL(blob) { files.push(blob); return 'blob:test'; } static revokeObjectURL() {} };
  await vm.runInNewContext(script, context);
  return { calls, files, result: files[0] ? JSON.parse(await files[0].text()) : null };
}
test('exports public API fields unchanged, without account cookies', async () => {
  const product = { id: 123, name: 'Produit test', permalink: 'https://istikbal.co.ma/produit/test/', prices: { price: '749000', currency_minor_unit: 2 }, images: [{src:'https://istikbal.co.ma/image.jpg'}] };
  const { calls, result } = await run([{ body: JSON.stringify([product]) }]);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].options.credentials, 'omit');
  assert.equal(calls[0].options.redirect, 'error');
  assert.equal(result.complete, true);
  assert.deepEqual(result.products[0].rawPublicProduct, product);
  assert.equal(result.products[0].isInStock, null);
});
test('stops on challenge and downloads a partial report without retrying', async () => {
  const { calls, result } = await run([{ body: 'Please wait while your request is being verified...', type: 'text/html' }]);
  assert.equal(calls.length, 1);
  assert.equal(result.complete, false);
  assert.equal(result.products.length, 0);
  assert.match(result.errors[0].message, /anti-bot/);
});
test('stops on rate limiting without retrying', async () => {
  const { calls, result } = await run([{ status: 429, body: '' }]);
  assert.equal(calls.length, 1);
  assert.equal(result.complete, false);
  assert.match(result.errors[0].message, /429/);
});
test('refuses execution on another domain', async () => {
  await assert.rejects(run([], 'https://example.com'), /Ouvrez/);
});
