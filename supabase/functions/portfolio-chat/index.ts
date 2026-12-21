import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { GatewayError, streamResponse } from 'npm:@lovable.dev/ai-gateway@0.3.8';
import type {} from '../_shared/ai-gateway/models.d.ts';
import { portfolioContent } from './portfolio-content.ts';
import { buildInstructions, RequestLimiter, validMessages } from './rules.ts';

const limiter = new RequestLimiter();
const origins = new Set(['https://colorful-journey-collection.lovable.app', 'https://portfoliojohnson.netlify.app', 'https://id-preview--1d1c1ab3-1ac1-481d-ba0d-4e9756bc2771.lovable.app', 'http://localhost:8080']);
let active = 0;
function json(error: string, status: number) {
  return new Response(JSON.stringify({error}), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
}
function explanation(error: unknown) {
  if (error instanceof GatewayError) {
    console.error('Portfolio AI error', {code: error.code, ids: error.ids, outcome: error.outcome});
    if (error.code === 'payment_required') return 'The AI assistant is temporarily unavailable because its AI credits are exhausted. Please contact Johnson directly.';
    if (error.code === 'rate_limited') return 'The assistant is busy. Please wait a little before asking again.';
  } else console.error('Portfolio AI application failure');
  return 'The assistant couldn’t finish this answer. Please try again later or contact Johnson directly.';
}
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'POST') return json('Use POST to ask a portfolio question.', 405);
  const origin = req.headers.get('origin');
  if (!origin || !(origins.has(origin) || /^https:\/\/([a-z0-9-]+\.)?lovableproject\.com$/.test(origin))) return json('This assistant is available through Johnson’s portfolio.', 403);
  if (Number(req.headers.get('content-length')) > 20000) return json('Your conversation is too long.', 400);
  let body;
  try { const raw = await req.text(); if (raw.length > 20000) return json('Your conversation is too long.', 400); body = JSON.parse(raw); }
  catch { return json('Please send a valid question.', 400); }
  if (!validMessages(body?.messages)) return json('Ask a question of up to 1,000 characters with no more than 12 conversation messages.', 400);
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (active >= 3 || !limiter.allow(ip)) return json('You’ve reached the question limit. Please wait a few minutes before asking again.', 429);
  active++;
  try {
    const result = await streamResponse({
      model: 'openai/gpt-6.1-sol',
      instructions: buildInstructions(portfolioContent),
      input: body.messages,
      max_output_tokens: 1200,
    });
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        let connected = true;
        const send = (data: object) => { if (connected) { try { controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`)); } catch { connected = false; } } };
        try {
          for await (const event of result) {
            if (event.type === 'response.output_text.delta' || event.type === 'response.refusal.delta') send({type: 'delta', text: event.delta});
            if (event.type === 'response.incomplete') throw new Error('Incomplete response');
          }
          send({type: 'done'});
        } catch (error) { send({type: 'error', message: explanation(error)}); }
        finally { active--; if (connected) controller.close(); }
      },
    });
    return new Response(stream, {headers: {...corsHeaders, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache'}});
  } catch (error) { active--; return json(explanation(error), error instanceof GatewayError && error.code === 'rate_limited' ? 429 : 503); }
});
