'use strict';
const { isIP } = require('node:net');

const pixelId = '1189916340233689';
const graphURL = 'https://graph.facebook.com/v25.0/' + pixelId + '/events';
const cookieId = /^fb\.\d{1,3}\.\d{13}\.[A-Za-z0-9._-]{1,500}$/;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  function fail(status) {
    res.statusCode = status;
    res.end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405);
  }
  const h = req.headers;
  if (h['sec-gpc'] === '1') return fail(204);
  if (h['sec-fetch-site'] && h['sec-fetch-site'] !== 'same-origin') return fail(403);
  let origin;
  try {
    origin = new URL(h.origin);
    if (origin.host !== h.host || origin.origin !== h.origin ||
        !(origin.protocol === 'https:' || (origin.protocol === 'http:' &&
          ['localhost', '127.0.0.1'].includes(origin.hostname)))) return fail(403);
  } catch { return fail(403); }
  if (!/^application\/json(?:;|$)/i.test(h['content-type'] || '')) return fail(415);
  if (Number(h['content-length']) > 2048) return fail(413);

  let body;
  try {
    body = req.body;
    if (Buffer.isBuffer(body)) body = body.toString('utf8');
    if (typeof body === 'string') body = JSON.parse(body);
  } catch { return fail(400); }
  if (!body || typeof body.event_id !== 'string' || !/^kpop_[a-f0-9]{32}$/.test(body.event_id) ||
      !['/', '/index.html', '/index'].includes(body.path) || !h['user-agent']) return fail(400);

  // A credencial existe somente no ambiente da função da Vercel.
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!token) {
    console.error('ViewContent: META_CAPI_ACCESS_TOKEN ausente.');
    return fail(503);
  }
  const user = { client_user_agent: h['user-agent'].slice(0, 1024) };
  const ip = (h['x-vercel-forwarded-for'] || h['x-forwarded-for'] || h['x-real-ip'] || '').split(',')[0].trim();
  if (isIP(ip)) user.client_ip_address = ip;

  const cookies = req.cookies || {};
  if (cookieId.test(cookies._fbp || '')) user.fbp = cookies._fbp;
  if (cookieId.test(cookies._fbc || '')) user.fbc = cookies._fbc;
  if (typeof body.fbclid === 'string' && /^[A-Za-z0-9._-]{1,500}$/.test(body.fbclid) &&
      (!user.fbc || user.fbc.split('.').slice(3).join('.') !== body.fbclid)) {
    user.fbc = 'fb.1.' + Date.now() + '.' + body.fbclid;
  }
  const event = {
    event_name: 'ViewContent',
    event_id: body.event_id,
    event_time: Math.floor(Date.now() / 1000),
    event_source_url: origin.origin + body.path,
    action_source: 'website',
    user_data: user,
    custom_data: {
      content_name: 'Photocards K-Pop Club',
      content_type: 'product',
      content_ids: ['photocards-kpop-club']
    }
  };
  try {
    const result = await fetch(graphURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ data: [event] }),
      redirect: 'error',
      signal: AbortSignal.timeout(5500)
    });
    const json = await result.json();
    if (!result.ok || json.events_received !== 1) {
      console.error('ViewContent: Meta não confirmou o evento.', result.status, Number(json.error?.code) || 0);
      return fail(502);
    }
    res.statusCode = 204;
    res.end();
  } catch {
    console.error('ViewContent: falha de comunicação com a Meta.');
    return fail(502);
  }
};
