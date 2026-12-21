import { z } from 'zod';
export const questionSchema = z.string().trim().min(1, 'Please enter a question.').max(1000, 'Please keep your question under 1,000 characters.');
export type ChatTurn = { role: 'user' | 'assistant'; content: string };
export async function askPortfolio(messages: ChatTurn[], onDelta: (text: string) => void) {
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/portfolio-chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
    body: JSON.stringify({ messages: messages.slice(-12).map(m => ({...m, content: m.content.slice(0,1000)})) }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'The assistant is unavailable. Please try again later.');
  }
  if (!response.body) throw new Error('The assistant returned an empty response.');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '', completed = false;
  const consume = () => {
    let end;
    while ((end = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0,end); buffer = buffer.slice(end + 2);
      for (const line of frame.split('\n')) {
        if (!line.startsWith('data: ')) continue;
        const event = JSON.parse(line.slice(6));
        if (event.type === 'error') throw new Error(event.message);
        if (event.type === 'delta' && typeof event.text === 'string') onDelta(event.text);
        if (event.type === 'done') completed = true;
      }
    }
  };
  try {
    while (true) { const {done,value} = await reader.read(); if (done) break; buffer += decoder.decode(value, {stream:true}); consume(); }
    buffer += decoder.decode(); consume();
    if (!completed) throw new Error('The connection ended before the answer finished. Please try again later.');
  } finally { reader.releaseLock(); }
}
