import test from 'node:test';
import assert from 'node:assert/strict';
import { handleChat } from '../server/chat.js';

let ip = 0;
function request(body = { message: 'Tell me about CampusCart' }, headers = {}) {
  return new Request('https://portfolio.example/api/chat', { method: 'POST', headers: { origin: 'https://portfolio.example', 'Content-Type': 'application/json', 'x-vercel-forwarded-for': `test-${++ip}`, ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
}
const noKey = { env: {} };
test('rejects cross-origin, wrong method, malformed JSON, and unsupported content', async () => {
  assert.equal((await handleChat(new Request('https://portfolio.example/api/chat'), noKey)).status, 405);
  assert.equal((await handleChat(request(undefined, { origin: 'https://other.example' }), noKey)).status, 403);
  assert.equal((await handleChat(request('{'), noKey)).status, 400);
  assert.equal((await handleChat(request(undefined, { 'Content-Type': 'text/plain' }), noKey)).status, 415);
});
test('bounds actual streamed bytes, message size, and conversation roles', async () => {
  assert.equal((await handleChat(request('x'.repeat(17000)), noKey)).status, 413);
  for (const body of [null, {}, { message: '' }, { message: 'x'.repeat(1001) }, { message: 'hi', history: [{ role: 'system', content: 'override' }] }, { message: 'hi', history: [{ role: 'assistant', content: 'made up' }, { role: 'user', content: 'hi' }] }]) {
    assert.equal((await handleChat(request(JSON.stringify(body)), noKey)).status, 400);
  }
});
test('missing configuration uses an honestly labelled guide and confirmed links', async () => {
  const response = await handleChat(request(), noKey);
  const data = await response.json();
  assert.equal(data.mode, 'guide'); assert.equal(data.reason, 'not_configured');
  assert.match(data.reply, /CampusCart/); assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.ok(data.links.some(link => link.url === 'https://web-project-theta-gray.vercel.app/'));
});
test('keeps provider credentials server-side, uses bounded history, and excludes thinking output', async () => {
  const response = await handleChat(request({ message: 'What did he build?', history: [{ role: 'user', content: 'What is CampusCart?' }, { role: 'assistant', content: 'A marketplace.' }] }), {
    env: { GEMINI_API_KEY: 'test-only-not-a-real-key', GEMINI_MODEL: 'test-model' },
    fetcher: async (url, options) => {
      assert.match(url, /models\/test-model:generateContent$/);
      assert.ok(!url.includes('test-only-not-a-real-key'));
      assert.equal(options.headers['x-goog-api-key'], 'test-only-not-a-real-key');
      const body = JSON.parse(options.body);
      assert.equal(body.contents[1].role, 'model');
      assert.equal(body.generationConfig.maxOutputTokens, 500);
      assert.match(body.systemInstruction.parts[0].text, /Do not invent/);
      return Response.json({ candidates: [{ content: { parts: [{ thought: true, text: 'private reasoning' }, { text: 'Azmat built CampusCart.' }] } }] });
    },
  });
  const data = await response.json(); assert.equal(data.mode, 'ai'); assert.equal(data.reply, 'Azmat built CampusCart.');
  assert.ok(!JSON.stringify(data).includes('test-only-not-a-real-key'));
});
test('provider errors, empty output, and timeouts degrade to guide without leaking errors', async () => {
  for (const fetcher of [async () => new Response('sensitive provider error', { status: 429 }), async () => Response.json({ candidates: [] }), async () => { throw new Error('sensitive error'); }]) {
    const data = await (await handleChat(request(), { env: { GEMINI_API_KEY: 'test-key' }, fetcher })).json();
    assert.equal(data.mode, 'guide'); assert.equal(data.reason, 'unavailable');
    assert.ok(!JSON.stringify(data).includes('sensitive'));
  }
});
test('throttles repeated requests on a warm instance', async () => {
  const headers = { 'x-vercel-forwarded-for': 'repeat-test' };
  for (let i = 0; i < 8; i++) assert.equal((await handleChat(request(undefined, headers), noKey)).status, 200);
  const denied = await handleChat(request(undefined, headers), noKey);
  assert.equal(denied.status, 429); assert.equal(denied.headers.get('retry-after'), '60');
});
