import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3001;
const USERS_FILE = path.join(__dirname, 'users.json');

function readUsers() {
  if (!fs.existsSync(USERS_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf-8');
    return raw.trim() ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Body too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeUser({ id, username, email, createdAt }) {
  return { id, username, email, createdAt };
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/api/users') {
    const users = readUsers().map(sanitizeUser);
    return sendJson(res, 200, { count: users.length, users });
  }

  if (req.method === 'POST' && url.pathname === '/api/register') {
    try {
      const { username = '', email = '', password = '' } = await readBody(req);
      const cleanUsername = String(username).trim();
      const cleanEmail = String(email).trim().toLowerCase();

      if (cleanUsername.length < 3 || !cleanEmail || String(password).length < 6) {
        return sendJson(res, 400, { message: 'Invalid registration data' });
      }

      const users = readUsers();
      const exists = users.some(
        (u) =>
          u.username.toLowerCase() === cleanUsername.toLowerCase() ||
          u.email.toLowerCase() === cleanEmail
      );

      if (exists) {
        return sendJson(res, 409, { message: 'Username or email is already taken' });
      }

      const newUser = {
        id: crypto.randomUUID(),
        username: cleanUsername,
        email: cleanEmail,
        passwordHash: hashPassword(String(password)),
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      writeUsers(users);

      return sendJson(res, 201, {
        message: 'Registration successful',
        user: sanitizeUser(newUser),
      });
    } catch (err) {
      return sendJson(res, 400, { message: err.message || 'Bad request' });
    }
  }

  if (req.method === 'POST' && url.pathname === '/api/login') {
    try {
      const { username = '', password = '' } = await readBody(req);
      const cleanUsername = String(username).trim().toLowerCase();

      const users = readUsers();
      const user = users.find((u) => u.username.toLowerCase() === cleanUsername);

      if (!user || !verifyPassword(String(password), user.passwordHash)) {
        return sendJson(res, 401, { message: 'Invalid username or password' });
      }

      return sendJson(res, 200, {
        message: 'Login successful',
        user: sanitizeUser(user),
      });
    } catch (err) {
      return sendJson(res, 400, { message: err.message || 'Bad request' });
    }
  }

  return sendJson(res, 404, { message: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
  console.log(`Registered users list: http://localhost:${PORT}/api/users`);
});
