import { BRIAN_CONTEXT, EASTER_EGGS, OFFER_LETTER_PROMPT } from '../components/brianContext';

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';
const MAX_CHAT_INPUT_LENGTH = 2000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const requestLog = new Map();

function isRateLimited(clientIp) {
  const now = Date.now();
  const timestamps = (requestLog.get(clientIp) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientIp, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(clientIp, timestamps);
  return false;
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

async function callGroqUpstream(apiKey, { messages, max_tokens }) {
  const upstream = await fetch(GROQ_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: 0.4,
      max_tokens,
    }),
  });

  const data = await upstream.json();
  if (!upstream.ok) {
    throw new Error(data?.error?.message || 'Groq API request failed');
  }

  return (data?.choices?.[0]?.message?.content || '').trim();
}

export async function action({ request }) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      { error: 'Server AI configuration is missing.' },
      500
    );
  }

  if (isRateLimited(getClientIp(request))) {
    return jsonResponse(
      { error: 'Too many requests. Please wait a minute and try again.' },
      429
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body' }, 400);
  }

  try {
    if (body?.mode === 'offer_letter') {
      const fields = body?.fields || {};
      const required = ['company', 'role', 'salary', 'duration', 'yourEmail'];
      if (required.some((key) => !String(fields[key] || '').trim())) {
        return jsonResponse(
          { error: 'Company, Role, Salary, Duration and Your Email are required.' },
          400
        );
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fields.yourEmail).trim())) {
        return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
      }

      const text = await callGroqUpstream(apiKey, {
        messages: [{ role: 'user', content: OFFER_LETTER_PROMPT(fields) }],
        max_tokens: 900,
      });

      return jsonResponse({ text });
    }

    if (body?.mode === 'chat') {
      const presetKey = typeof body?.preset === 'string' ? body.preset : null;
      if (presetKey) {
        const presetTemplate = EASTER_EGGS[presetKey];
        if (!presetTemplate || !presetTemplate.startsWith('__GROQ__:')) {
          return jsonResponse({ error: 'Unknown preset command.' }, 400);
        }
        const directive = presetTemplate.slice('__GROQ__:'.length).trim();
        const text = await callGroqUpstream(apiKey, {
          messages: [
            { role: 'system', content: `${BRIAN_CONTEXT}\n\nIMPORTANT TASK:\n${directive}` },
            { role: 'user', content: 'Introduce Brian Chege and summarize his background, skills, and experience.' },
          ],
          max_tokens: 700,
        });
        return jsonResponse({ text });
      }

      const input = typeof body?.input === 'string' ? body.input.trim() : '';
      if (!input) {
        return jsonResponse({ error: 'Prompt input is required.' }, 400);
      }
      if (input.length > MAX_CHAT_INPUT_LENGTH) {
        return jsonResponse(
          { error: `Prompt must be under ${MAX_CHAT_INPUT_LENGTH} characters.` },
          400
        );
      }

      const text = await callGroqUpstream(apiKey, {
        messages: [
          { role: 'system', content: BRIAN_CONTEXT },
          { role: 'user', content: input },
        ],
        max_tokens: 400,
      });

      return jsonResponse({ text });
    }

    return jsonResponse({ error: 'Invalid request mode.' }, 400);
  } catch (err) {
    return jsonResponse(
      { error: err?.message || 'Unexpected error communicating with Groq' },
      502
    );
  }
}

