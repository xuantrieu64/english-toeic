// Vercel Serverless Function: ghi nhận & truy vấn danh sách thiết bị truy cập
// Hỗ trợ lưu bền vững qua Upstash Redis / Vercel KV (nếu cấu hình env) hoặc fallback bộ nhớ tạm.

const ADMIN_USER = process.env.ADMIN_USERNAME || 'trieu-admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'Trieu@1234';
const STORAGE_KEY = 'toeic_master_access_logs';
const MAX_LOGS = 300;

// Fallback bộ nhớ tạm trên instance serverless khi chưa cấu hình Redis/KV
if (!globalThis.__toeicAccessLogs) {
  globalThis.__toeicAccessLogs = [];
}

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return { url: url.replace(/\/$/, ''), token };
  return null;
}

async function redisCommand(config, commandParts) {
  const resp = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commandParts)
  });
  if (!resp.ok) {
    throw new Error(`Redis error ${resp.status}`);
  }
  const data = await resp.json();
  return data.result;
}

async function readLogs() {
  const redis = getRedisConfig();
  if (redis) {
    const raw = await redisCommand(redis, ['GET', STORAGE_KEY]);
    if (!raw) return { logs: [], persistent: true };
    try {
      const parsed = JSON.parse(raw);
      return { logs: Array.isArray(parsed) ? parsed : [], persistent: true };
    } catch {
      return { logs: [], persistent: true };
    }
  }
  return { logs: globalThis.__toeicAccessLogs, persistent: false };
}

async function writeLogs(logs) {
  const trimmed = logs.slice(0, MAX_LOGS);
  const redis = getRedisConfig();
  if (redis) {
    await redisCommand(redis, ['SET', STORAGE_KEY, JSON.stringify(trimmed)]);
    return true;
  }
  globalThis.__toeicAccessLogs = trimmed;
  return false;
}

function extractClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'Unknown IP';
}

function parseDeviceFromUA(ua) {
  if (!ua) return 'Thiết bị không xác định';
  let device = 'Máy tính / Desktop';
  if (/iPhone/i.test(ua)) device = 'iPhone';
  else if (/iPad/i.test(ua)) device = 'iPad';
  else if (/Android/i.test(ua)) {
    const match = ua.match(/Android[^;]*;\s*([^)]+?)(?:\s+Build|\))/i);
    device = match && match[1] ? `Android (${match[1].trim()})` : 'Điện thoại Android';
  } else if (/Windows NT/i.test(ua)) device = 'Windows PC';
  else if (/Macintosh|Mac OS X/i.test(ua)) device = 'Mac / macOS';
  else if (/Linux/i.test(ua)) device = 'Linux PC';

  let browser = '';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\//i.test(ua) || /Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  return browser ? `${device} • ${browser}` : device;
}

function isAuthorized(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Basic ')) return false;
  try {
    const decoded = Buffer.from(authHeader.slice(6), 'base64').toString('utf8');
    const sep = decoded.indexOf(':');
    if (sep < 0) return false;
    const user = decoded.slice(0, sep);
    const pass = decoded.slice(sep + 1);
    return user === ADMIN_USER && pass === ADMIN_PASS;
  } catch {
    return false;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'POST') {
    let body = {};
    if (typeof req.body === 'string') {
      try {
        body = JSON.parse(req.body);
      } catch {
        body = {};
      }
    } else if (req.body && typeof req.body === 'object') {
      body = req.body;
    }

    // Xác thực đăng nhập admin
    if (body.action === 'login') {
      const ok = body.username === ADMIN_USER && body.password === ADMIN_PASS;
      if (!ok) {
        return res.status(401).json({ ok: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng.' });
      }
      return res.status(200).json({ ok: true, username: ADMIN_USER });
    }

    // Ghi nhận lượt truy cập mới
    const ip = extractClientIp(req);
    const ua = req.headers['user-agent'] || '';
    const deviceName =
      typeof body.deviceName === 'string' && body.deviceName.trim()
        ? body.deviceName.trim().slice(0, 120)
        : parseDeviceFromUA(ua);

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ip,
      deviceName,
      userAgent: ua.slice(0, 220),
      visitedAt: new Date().toISOString()
    };

    try {
      const { logs, persistent } = await readLogs();
      logs.unshift(entry);
      await writeLogs(logs);
      return res.status(200).json({ ok: true, entry, persistent });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }

  if (req.method === 'GET') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ ok: false, message: 'Chưa đăng nhập hoặc sai thông tin.' });
    }
    try {
      const { logs, persistent } = await readLogs();
      return res.status(200).json({ ok: true, logs, persistent });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }

  if (req.method === 'DELETE') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ ok: false, message: 'Không có quyền thực hiện.' });
    }
    try {
      await writeLogs([]);
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ ok: false, message: err.message });
    }
  }

  return res.status(405).json({ ok: false, message: 'Method not allowed' });
};
