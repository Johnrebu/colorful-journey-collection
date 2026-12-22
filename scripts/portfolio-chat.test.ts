import { afterEach, expect, mock, test } from 'bun:test';
import { askPortfolio } from '../src/lib/chat/portfolioAi';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test('connects directly to Lovable Cloud when Vite variables are absent', async () => {
  const request = mock(async () => new Response('data: {"type":"delta","text":"Johnson uses React."}\n\ndata: {"type":"done"}\n\n', { headers: { 'Content-Type': 'text/event-stream' } }));
  globalThis.fetch = request as unknown as typeof fetch;
  let answer = '';
  await askPortfolio([{ role: 'user', content: 'What are Johnson’s skills?' }], text => { answer += text; });
  expect(request.mock.calls[0][0]).toBe('https://epfqzoniyldpktyyyaxv.supabase.co/functions/v1/portfolio-chat');
  expect(request.mock.calls[0][1].headers.apikey).toBe('sb_publishable_dYdK9jt0sPdSema6ykfPbA_gtLJZ3WP');
  expect(answer).toBe('Johnson uses React.');
});

test('rejects an HTML page fallback rather than interpreting it as an AI answer', async () => {
  globalThis.fetch = mock(async () => new Response('<html>Portfolio</html>', { headers: { 'Content-Type': 'text/html' } })) as unknown as typeof fetch;
  await expect(askPortfolio([{ role: 'user', content: 'Skills?' }], () => {})).rejects.toThrow('The website could not connect to the AI assistant.');
});

test('preserves backend errors for rate-limit recovery', async () => {
  globalThis.fetch = mock(async () => new Response(JSON.stringify({ error: 'Please wait before asking again.' }), { status: 429, headers: { 'Content-Type': 'application/json' } })) as unknown as typeof fetch;
  await expect(askPortfolio([{ role: 'user', content: 'Skills?' }], () => {})).rejects.toThrow('Please wait before asking again.');
});