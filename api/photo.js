const ALLOWED_HOST_PATTERNS = [
  /^dau-an-60-nam\.vercel\.app$/i,
  /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/i,
  /^drive\.google\.com$/i,
  /^lh\d+\.googleusercontent\.com$/i,
  /^[a-z0-9.-]+\.s3\.[a-z0-9-]+\.amazonaws\.com$/i,
  /^s3\.[a-z0-9-]+\.amazonaws\.com$/i
];

function isPrivateOrBlockedHost(hostname) {
  const h = String(hostname || '').toLowerCase().trim();
  if (!h) return true;
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal')) return true;
  // Chặn IPv4 / IPv6 literal (tránh SSRF vào mạng nội bộ / metadata 169.254.169.254)
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return true;
  if (h.includes(':') || h.startsWith('[')) return true;
  return !ALLOWED_HOST_PATTERNS.some((re) => re.test(h));
}

function buildTargetUrl(req) {
  const rawUrl = String((req.query && req.query.url) || '').trim();
  const driveId = String((req.query && req.query.id) || '').trim();

  if (driveId) {
    if (!/^[a-zA-Z0-9_-]{10,80}$/.test(driveId)) return null;
    return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`;
  }

  if (!rawUrl || rawUrl.length > 2048) return null;

  // Hỗ trợ đường dẫn tương đối cùng origin (/assets/...)
  if (rawUrl.startsWith('/')) {
    if (rawUrl.startsWith('//') || rawUrl.includes('..')) return null;
    const host = req.headers.host || 'dau-an-60-nam.vercel.app';
    return `https://${host}${rawUrl}`;
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch (_) {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  if (isPrivateOrBlockedHost(parsed.hostname)) return null;
  return parsed.toString();
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const targetUrl = buildTargetUrl(req);
  if (!targetUrl) {
    return res.status(400).json({ ok: false, error: 'Invalid or disallowed photo URL/ID' });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const upstream = await fetch(targetUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8'
      }
    });
    clearTimeout(timer);

    if (!upstream.ok) {
      return res.status(upstream.status).json({ ok: false, error: 'Upstream photo fetch failed' });
    }

    // Kiểm tra lại host sau redirect để chống SSRF qua open-redirect
    try {
      const finalHost = new URL(upstream.url || targetUrl).hostname;
      if (isPrivateOrBlockedHost(finalHost)) {
        return res.status(403).json({ ok: false, error: 'Blocked redirect host' });
      }
    } catch (_) {
      return res.status(400).json({ ok: false, error: 'Invalid final URL' });
    }

    const rawType = String(upstream.headers.get('content-type') || '').toLowerCase();
    const isImage = rawType.startsWith('image/');
    const contentType = isImage ? rawType.split(';')[0].trim() : 'image/jpeg';

    const arrayBuf = await upstream.arrayBuffer();
    if (!arrayBuf || arrayBuf.byteLength === 0) {
      return res.status(502).json({ ok: false, error: 'Empty photo response' });
    }
    if (arrayBuf.byteLength > 25 * 1024 * 1024) {
      return res.status(413).json({ ok: false, error: 'Photo exceeds 25MB limit' });
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Length', String(arrayBuf.byteLength));

    if (req.method === 'HEAD') {
      return res.status(200).end();
    }
    return res.status(200).send(Buffer.from(arrayBuf));
  } catch (err) {
    clearTimeout(timer);
    if (err && err.name === 'AbortError') {
      return res.status(504).json({ ok: false, error: 'Upstream photo timeout' });
    }
    console.error('[api/photo] Error:', err);
    return res.status(502).json({ ok: false, error: 'Failed to proxy photo' });
  }
}
