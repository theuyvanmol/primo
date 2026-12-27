/* PRIMO enquiry endpoint for the service picker (Vercel serverless function).
   Required environment variable:
     RESEND_API_KEY   API key from https://resend.com (sends the email)
   Optional:
     CONTACT_TO       recipient (defaults to the address in CONTACT_TO, then the PRIMO inbox)
     CONTACT_FROM     verified sender, e.g. "PRIMO Website <website@primo-mc.com>"
     ALLOWED_ORIGINS  extra comma-separated origins allowed to post
   Spam protection: honeypot field, minimum fill time, per-IP rate limit and strict value whitelists.
*/
'use strict';
const TO = process.env.CONTACT_TO || 'theuy.vanmol@primo-mc.com';
const FROM = process.env.CONTACT_FROM || 'PRIMO Website <onboarding@resend.dev>';
const ORIGINS = ['https://www.primo-mc.com', 'https://primo-mc.com']
  .concat((process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));
const SERVICES = {
  'website-development': 'Website design & development', 'digital-marketing': 'Digital marketing', 'seo-content': 'SEO & content',
  'paid-advertising': 'Paid advertising', 'ai-automation': 'AI & automation', 'connected-plan': 'A connected marketing plan'
};
const BUSINESS = ['Restaurant, bar or hospitality', 'Retail or ecommerce', 'Education or training', 'Health, beauty or lifestyle', 'Property, resort or travel', 'Professional services', 'Something else'];
const MARKETS = ['United Kingdom', 'Thailand', 'Vietnam', 'Elsewhere'];
const STAGE = ['Starting something new', 'Established, with a website', 'Established, need a rebuild'];
const BUDGET = { GBP: ['Under £1,000', '£1,000 – £3,000', '£3,000 – £7,500', '£7,500 +', 'Not sure yet'], THB: ['Under ฿40,000', '฿40,000 – ฿120,000', '฿120,000 – ฿300,000', '฿300,000 +', 'Not sure yet'] };
const TIMELINE = ['As soon as possible', 'Within 1–3 months', 'Later this year', 'Just exploring'];
const VIA = ['Email', 'Phone call', 'WhatsApp'];
const EMAIL = /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const hits = new Map();

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/[\r\n\u2028\u2029]+/g, ' ');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (v, list) => (list.includes(v) ? v : '');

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

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { ok: false, error: 'method_not_allowed' }); }
  const origin = req.headers.origin;
  if (origin && !ORIGINS.includes(origin)) return send(res, 403, { ok: false, error: 'forbidden' });
  if (!/^application\/json/i.test(req.headers['content-type'] || '')) return send(res, 415, { ok: false, error: 'unsupported_type' });
  if (!process.env.RESEND_API_KEY) return send(res, 503, { ok: false, error: 'not_configured' });

  let b = req.body;
  if (typeof b === 'string') { if (b.length > 20000) return send(res, 413, { ok: false, error: 'too_large' }); try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { ok: false, error: 'invalid' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return send(res, 429, { ok: false, error: 'rate_limited' });
  if (b.hp) return send(res, 200, { ok: true }); // honeypot: pretend success to bots
  if (!(Number(b.elapsed) > 4000)) return send(res, 400, { ok: false, error: 'too_fast' });

  const services = (Array.isArray(b.services) ? b.services : []).filter(s => SERVICES[s]).filter((s, i, a) => a.indexOf(s) === i).slice(0, 6);
  const name = oneLine(b.name, 120), business = oneLine(b.business, 160), email = oneLine(b.email, 254), phone = oneLine(b.phone, 30);
  const digits = phone.replace(/\D/g, '');
  if (!services.length || !name || !business || !EMAIL.test(email) || digits.length < 7 || digits.length > 15) return send(res, 400, { ok: false, error: 'invalid' });

  const cur = b.currency === 'THB' ? 'THB' : 'GBP';
  const bi = Number.isInteger(b.budget) && b.budget >= 0 && b.budget < 5 ? b.budget : -1;
  const budget = bi >= 0 ? BUDGET[cur][bi] : 'Not given';
  const timeline = pick(b.timeline, TIMELINE) || 'Not given';
  const markets = (Array.isArray(b.markets) ? b.markets : []).filter(m => MARKETS.includes(m));
  const fu = (b.followups && typeof b.followups === 'object') ? b.followups : {};
  const follow = services.filter(s => fu[s]).map(s => SERVICES[s] + ': ' + oneLine(fu[s], 80));
  const marketing = b.marketing === true;
  const url = oneLine(b.url, 200), notes = clean(b.notes, 2000), via = pick(b.via, VIA) || 'Email';
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].map(k => [k, oneLine(b[k], 120) || '-']);
  // Simple priority hint so the best-fit leads are read first.
  let score = 0; if (bi === 3) score += 3; else if (bi === 2) score += 2; else if (bi === 1) score += 1; if (timeline === TIMELINE[0]) score += 2; else if (timeline === TIMELINE[1]) score += 1; if (services.length > 1) score += 1;
  const priority = score >= 4 ? 'High' : score >= 2 ? 'Medium' : 'Standard';
  const when = new Date().toISOString();

  const rows = [['Priority', priority], ['Name', name], ['Business', business], ['Email', email], ['Phone', phone], ['Prefers', via],
    ['Services', services.map(s => SERVICES[s]).join(', ')], ['Details', follow.join(' | ') || '-'], ['Business type', pick(b.business_type, BUSINESS) || '-'],
    ['Markets', markets.join(', ') || '-'], ['Stage', pick(b.stage, STAGE) || '-'], ['Budget (' + cur + ')', budget], ['Start', timeline], ['Website / social', url || '-'],
    ['Marketing emails', marketing ? 'YES, opted in ' + when : 'No'], ['Page', oneLine(b.page, 120) || '-']].concat(utm);
  const text = ['New service enquiry from primo-mc.com', ''].concat(rows.map(r => r[0] + ': ' + r[1]), ['', 'Notes:', notes || '-']).join('\n');
  const html = '<h2>New service enquiry from primo-mc.com</h2><table cellpadding="6" style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif">' +
    rows.map(r => '<tr><td style="color:#666;vertical-align:top">' + esc(r[0]) + '</td><td><strong>' + esc(r[1]) + '</strong></td></tr>').join('') +
    '</table><h3>Notes</h3><p style="white-space:pre-wrap;font:15px/1.6 Arial,sans-serif">' + esc(notes || '-') + '</p>';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: '[' + priority + '] PRIMO enquiry: ' + business.slice(0, 80) + ' (' + services.map(s => SERVICES[s]).join(', ').slice(0, 60) + ')', text, html })
    });
    if (!r.ok) { console.error('resend_failed', r.status); return send(res, 502, { ok: false, error: 'send_failed' }); }
  } catch (e) { console.error('resend_error'); return send(res, 502, { ok: false, error: 'send_failed' }); }
  return send(res, 200, { ok: true });
};
