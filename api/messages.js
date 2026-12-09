import crypto from 'node:crypto';
import { put, list, get, del } from '@vercel/blob';

const ADMIN_USER = process.env.MAILBOX_ADMIN_USER || 'admin1201@cloud.com';
const ADMIN_PASS = process.env.MAILBOX_ADMIN_PASS || 'cloud1201k10';
const PREFIX = 'messages/';
const RESET_EPOCH_PATH = 'meta/reset-epoch.json';

async function getResetEpoch() {
  try {
    const file = await get(RESET_EPOCH_PATH, { access: 'private', useCache: false });
    if (!file || file.statusCode !== 200 || !file.stream) return '0';
    const txt = await readStreamText(file.stream);
    const parsed = JSON.parse(txt);
    return String(parsed.epoch || '0');
  } catch (_) {
    return '0';
  }
}

async function bumpResetEpoch() {
  const epoch = String(Date.now());
  await put(RESET_EPOCH_PATH, JSON.stringify({ epoch }), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true
  });
  return epoch;
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isAuthorizedAdmin(req) {
  const user = req.headers['x-admin-user'] || '';
  const pass = req.headers['x-admin-pass'] || '';
  return safeEqual(user, ADMIN_USER) && safeEqual(pass, ADMIN_PASS);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch (_) {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch (_) {
    return {};
  }
}

async function readStreamText(stream) {
  if (!stream) return '';
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  return text;
}

async function listAllMessageBlobs() {
  const all = [];
  let cursor;
  let guard = 0;
  do {
    const res = await list({ prefix: PREFIX, limit: 1000, cursor });
    if (Array.isArray(res.blobs)) {
      all.push(...res.blobs);
    }
    cursor = res.hasMore ? res.cursor : undefined;
    guard += 1;
  } while (cursor && guard < 20);
  return all;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const from = String(body.from || '').trim().slice(0, 80) || 'Ẩn danh';
      const content = String(body.content || '').trim().slice(0, 2000);

      if (!content) {
        return res.status(400).json({ ok: false, error: 'Nội dung lời nhắn không được để trống.' });
      }

      const id = `msg_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
      const pathname = `${PREFIX}${id}.json`;
      const entry = {
        id,
        pathname,
        from,
        content,
        createdAt: new Date().toISOString()
      };

      await put(pathname, JSON.stringify(entry), {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false
      });

      return res.status(201).json({ ok: true, message: entry });
    }

    if (req.method === 'GET') {
      // Endpoint công khai nhẹ trả về mã phiên reset hộp thư (không lộ lời nhắn)
      if (String((req.query && req.query.meta) || '') === '1') {
        const epoch = await getResetEpoch();
        return res.status(200).json({ ok: true, epoch });
      }

      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }

      const blobs = await listAllMessageBlobs();
      const messages = [];
      const BATCH = 15;

      for (let i = 0; i < blobs.length; i += BATCH) {
        const slice = blobs.slice(i, i + BATCH);
        const batchResults = await Promise.all(
          slice.map(async (b) => {
            try {
              const file = await get(b.pathname, { access: 'private', useCache: false });
              if (!file || file.statusCode !== 200 || !file.stream) return null;
              const txt = await readStreamText(file.stream);
              const parsed = JSON.parse(txt);
              return {
                id: parsed.id || b.pathname,
                pathname: b.pathname,
                from: parsed.from || 'Ẩn danh',
                content: parsed.content || '',
                createdAt: parsed.createdAt || b.uploadedAt || ''
              };
            } catch (_) {
              return null;
            }
          })
        );
        batchResults.forEach((m) => {
          if (m) messages.push(m);
        });
      }

      messages.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return res.status(200).json({ ok: true, count: messages.length, messages });
    }

    if (req.method === 'DELETE') {
      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }

      const body = await readJsonBody(req);
      const isClearAll =
        String((req.query && req.query.all) || '').toLowerCase() === '1' ||
        String((req.query && req.query.all) || '').toLowerCase() === 'true' ||
        body.all === true;

      if (isClearAll) {
        const blobs = await listAllMessageBlobs();
        const paths = blobs.map((b) => b.pathname).filter((p) => p && p.startsWith(PREFIX));
        const CHUNK = 50;
        for (let i = 0; i < paths.length; i += CHUNK) {
          await del(paths.slice(i, i + CHUNK));
        }
        const epoch = await bumpResetEpoch();
        return res.status(200).json({ ok: true, deletedAll: true, deletedCount: paths.length, epoch });
      }

      let pathname = String((req.query && req.query.pathname) || body.pathname || '').trim();
      const id = String((req.query && req.query.id) || body.id || '').trim();
      if (!pathname && id) {
        pathname = id.startsWith(PREFIX) ? id : `${PREFIX}${id}.json`;
      }

      if (!pathname || !pathname.startsWith(PREFIX) || !pathname.endsWith('.json') || pathname.includes('..')) {
        return res.status(400).json({ ok: false, error: 'Invalid message pathname' });
      }

      await del(pathname);
      return res.status(200).json({ ok: true, deleted: pathname });
    }

    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  } catch (err) {
    console.error('[api/messages] Error:', err);
    return res.status(500).json({ ok: false, error: 'Lỗi máy chủ lưu trữ hộp thư.' });
  }
}
