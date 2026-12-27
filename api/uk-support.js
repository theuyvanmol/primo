/* UK client support endpoint for former Blue Shark clients (Vercel serverless).
   Required environment variables:
     RESEND_API_KEY   API key from https://resend.com
     RECAPTCHA_SECRET Google reCAPTCHA v2 secret key
   Optional:
     UK_SUPPORT_TO    recipient (falls back to CONTACT_TO, then theuy.vanmol@primo-mc.com)
     CONTACT_TO       used when UK_SUPPORT_TO is unset
     CONTACT_FROM     verified sender
     ALLOWED_ORIGINS  extra comma-separated origins allowed to post
*/
'use strict';
const TO = process.env.UK_SUPPORT_TO || process.env.CONTACT_TO || 'theuy.vanmol@primo-mc.com';
const FROM = process.env.CONTACT_FROM || 'PRIMO Website <onboarding@resend.dev>';
const ORIGINS = ['https://www.primo-mc.com', 'https://primo-mc.com']
  .concat((process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));
const HOSTS = ORIGINS.map(o => { try { return new URL(o).hostname; } catch (e) { return ''; } });
const EMAIL = /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const PRIORITY = ['Normal', 'High', 'Critical'];
const SUBJECT = ['Hosting / Domain', 'Email Support', 'Web Development', 'Other'];
const AGREEMENT = ['Yes', 'No'];
const ALLOWED_TYPES = /^(image\/(jpeg|png|gif|webp)|application\/pdf|text\/plain|application\/zip|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document|audio\/(mpeg|wav|mp4)|video\/(mp4|quicktime))$/i;
const hits = new Map();

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/[\r\n\u2028\u2029]+/g, ' ');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function send(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(body));
}
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) for (const k of hits.keys()) { if (!hits.get(k).some(t => now - t < win)) hits.delete(k); }
  return list.length > 5;
}
function safeName(name) {
  return oneLine(name, 80).replace(/[^A-Za-z0-9._-]+/g, '_') || 'attachment';
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { ok: false, error: 'method_not_allowed' }); }
  const origin = req.headers.origin;
  let originHost = '';
  try { originHost = origin ? new URL(origin).hostname : ''; } catch (e) { originHost = ''; }
  if (origin && !ORIGINS.includes(origin) && !/\.vercel\.app$/i.test(originHost)) return send(res, 403, { ok: false, error: 'forbidden' });
  if (!/^application\/json/i.test(req.headers['content-type'] || '')) return send(res, 415, { ok: false, error: 'unsupported_type' });
  if (!process.env.RESEND_API_KEY || !process.env.RECAPTCHA_SECRET) return send(res, 503, { ok: false, error: 'not_configured' });

  let b = req.body;
  if (typeof b === 'string') { if (b.length > 4500000) return send(res, 413, { ok: false, error: 'too_large' }); try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { ok: false, error: 'invalid' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return send(res, 429, { ok: false, error: 'rate_limited' });
  if (b.website) return send(res, 200, { ok: true });

  const name = oneLine(b.name, 120), email = oneLine(b.email, 254), phone = oneLine(b.phone, 40);
  const url = oneLine(b.url, 240), agreement = AGREEMENT.includes(b.agreement) ? b.agreement : '';
  const priority = PRIORITY.includes(b.priority) ? b.priority : 'Normal';
  const subject = SUBJECT.includes(b.subject) ? b.subject : '';
  const message = clean(b.message, 4000);
  const token = clean(b.recaptcha, 4096);
  if (!name || !EMAIL.test(email) || !agreement || !subject || message.length < 10) return send(res, 400, { ok: false, error: 'invalid' });
  if (!token) return send(res, 400, { ok: false, error: 'captcha_required' });

  let attachment = null;
  if (b.attachment && typeof b.attachment === 'object') {
    const filename = safeName(b.attachment.filename);
    const type = oneLine(b.attachment.type, 120);
    const content = String(b.attachment.content || '');
    if (!ALLOWED_TYPES.test(type) || !/^[A-Za-z0-9+/=\s]+$/.test(content)) return send(res, 400, { ok: false, error: 'invalid_file' });
    const bytes = Buffer.from(content.replace(/\s+/g, ''), 'base64');
    if (!bytes.length || bytes.length > 2500000) return send(res, 413, { ok: false, error: 'too_large' });
    attachment = { filename, content: bytes.toString('base64') };
  }

  try {
    const form = new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET, response: token });
    if (ip) form.set('remoteip', ip);
    const vr = await fetch('https://www.google.com/recaptcha/api/siteverify', { method: 'POST', body: form, signal: AbortSignal.timeout(8000) });
    const vj = await vr.json();
    if (!vj.success || (vj.hostname && !HOSTS.includes(vj.hostname) && !/\.vercel\.app$/i.test(vj.hostname))) return send(res, 400, { ok: false, error: 'captcha_failed' });
  } catch (e) { return send(res, 502, { ok: false, error: 'captcha_unavailable' }); }

  const rows = [
    ['Name', name], ['Email', email], ['Phone', phone || '-'], ['Website URL', url || '-'],
    ['Support agreement', agreement], ['Priority', priority], ['Subject', subject]
  ];
  const text = ['UK support request from primo-mc.com', ''].concat(rows.map(r => r[0] + ': ' + r[1]), ['', 'Details:', message]).join('\n');
  const html = '<h2>UK support request from primo-mc.com</h2><table cellpadding="6" style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif">' +
    rows.map(r => '<tr><td style="color:#666">' + r[0] + '</td><td><strong>' + esc(r[1]) + '</strong></td></tr>').join('') +
    '</table><h3>Details</h3><p style="white-space:pre-wrap;font:15px/1.6 Arial,sans-serif">' + esc(message) + '</p>';
  const payload = {
    from: FROM, to: [TO], reply_to: email,
    subject: '[' + priority + '] UK support: ' + subject + ' — ' + name.slice(0, 60),
    text, html
  };
  if (attachment) payload.attachments = [attachment];
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(15000),
      headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!r.ok) { console.error('resend_failed', r.status); return send(res, 502, { ok: false, error: 'send_failed' }); }
  } catch (e) { console.error('resend_error'); return send(res, 502, { ok: false, error: 'send_failed' }); }
  return send(res, 200, { ok: true });
};
