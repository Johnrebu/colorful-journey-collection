import { afterEach, expect, mock, test } from 'bun:test';
import { deliverContact, emailDraftLink } from '../src/components/contact/contactDelivery';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });
const message = { name: 'Johnson', email: 'test@example.com', subject: 'Design & development', message: 'A useful project enquiry.' };

test('confirmed delivery uses Cloud without external hosting environment settings', async () => {
  const request = mock(async () => Response.json({ success: true }));
  globalThis.fetch = request as unknown as typeof fetch;
  expect(await deliverContact(message, 5000)).toBe(true);
  expect(request.mock.calls[0][0]).toBe('https://epfqzoniyldpktyyyaxv.supabase.co/functions/v1/send-contact-email');
  expect(JSON.parse(request.mock.calls[0][1].body).message).toBe('Subject: Design & development\n\nA useful project enquiry.');
});

test('email failure never counts as delivery or sends details to another provider', async () => {
  const request = mock(async () => Response.json({ error: 'Delivery failed' }, { status: 502 }));
  globalThis.fetch = request as unknown as typeof fetch;
  expect(await deliverContact(message, 5000)).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
});

test('unconfirmed and unavailable responses require recovery', async () => {
  for (const response of [Response.json({}), new Response('<html>Site</html>'), Response.json({ error: 'Too many messages' }, { status: 429 })]) {
    globalThis.fetch = mock(async () => response) as unknown as typeof fetch;
    expect(await deliverContact(message, 5000)).toBe(false);
  }
  globalThis.fetch = mock(async () => { throw new Error('Offline'); }) as unknown as typeof fetch;
  expect(await deliverContact(message, 5000)).toBe(false);
});

test('email draft preserves subject, message and sender details without claiming delivery', () => {
  const link = emailDraftLink(message);
  expect(link.startsWith('mailto:johnchemist91@gmail.com?')).toBe(true);
  const query = new URLSearchParams(link.split('?')[1]);
  expect(query.get('subject')).toBe('Design & development');
  expect(query.get('body')).toBe('Name: Johnson\nEmail: test@example.com\nPhone: Not provided\n\nA useful project enquiry.');
});