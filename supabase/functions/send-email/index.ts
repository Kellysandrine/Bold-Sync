import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const agencyEmail = 'info@boldsyncrw.com';
const reply = (status: number, body: { error: string } | { success: true }) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' });

  try {
    const payload = await req.json();
    if (!payload || !['forward', 'reply'].includes(payload.type) ||
        typeof payload.subject !== 'string' || !payload.subject.trim() || payload.subject.length > 200 ||
        typeof payload.body !== 'string' || !payload.body.trim() || payload.body.length > 20000) {
      return reply(400, { error: 'Invalid message' });
    }

    const isReply = payload.type === 'reply';
    if (isReply) {
      const token = req.headers.get('Authorization')?.match(/^Bearer (.+)$/i)?.[1];
      if (!token) return reply(401, { error: 'Sign in before replying' });
      const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
      const { data, error } = await client.auth.getUser(token);
      if (error || !data.user) return reply(401, { error: 'Sign in before replying' });
    }

    const recipient = isReply ? payload.to : agencyEmail;
    const replyTo = isReply ? undefined : payload.from_email;
    if (typeof recipient !== 'string' || !emailPattern.test(recipient) ||
        (!isReply && (typeof replyTo !== 'string' || !emailPattern.test(replyTo)))) {
      return reply(400, { error: 'Invalid email address' });
    }
    const apiKey = Deno.env.get('RESEND_API_KEY');
    const from = Deno.env.get('BOLDSYNC_FROM_EMAIL');
    if (!apiKey || !from) return reply(503, { error: 'Email delivery is not configured' });
    const original = typeof payload.original_message === 'string' ? payload.original_message.slice(0, 20000) : '';
    const text = isReply
      ? [payload.body, original && `Original message:\n${original}`].filter(Boolean).join('\n\n')
      : `From: ${String(payload.from_name ?? '').slice(0, 200)} <${replyTo}>\n\n${payload.body}`;
    const outbound = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [recipient], reply_to: replyTo, subject: payload.subject, text }),
    });
    if (!outbound.ok) return reply(502, { error: 'The email provider did not accept the message' });
    return reply(200, { success: true });
  } catch {
    return reply(500, { error: 'Email could not be sent' });
  }
});
