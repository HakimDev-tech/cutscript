module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
    return;
  }

  const apiKey = process.env.WHOP_API_KEY;
  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, configured: false, error: 'WHOP_API_KEY_NOT_CONFIGURED' }));
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (_) {
      body = {};
    }
  }

  const licenseKey = String(body?.licenseKey || '').trim();
  if (!licenseKey || licenseKey.length > 200) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, valid: false, error: 'INVALID_LICENSE_FORMAT' }));
    return;
  }

  try {
    const resp = await fetch(`https://api.whop.com/api/v1/memberships/${encodeURIComponent(licenseKey)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Api-Version-Date': '2026-08-21-1',
      },
    });

    if (resp.status === 404) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: true, valid: false, status: 'not_found' }));
      return;
    }

    if (!resp.ok) {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: 'WHOP_API_ERROR', code: resp.status }));
      return;
    }

    const data = await resp.json();
    const activeStatuses = new Set(['active', 'completed', 'trialing']);
    let valid = activeStatuses.has(data?.status);

    const expectedProductId = process.env.WHOP_PRODUCT_ID;
    if (valid && expectedProductId) {
      const actualProductId = data?.product_id || data?.product?.id;
      valid = actualProductId === expectedProductId;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: true, valid, status: data?.status || 'unknown' }));
  } catch (_) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'WHOP_NETWORK_ERROR' }));
  }
};
