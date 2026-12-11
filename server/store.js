import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '.data');
const TOKENS_FILE = path.join(DATA_DIR, 'oauth-tokens.json');
const CACHE_FILE = path.join(DATA_DIR, 'reviews-cache.json');

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function deriveKey(secret) {
  return crypto.scryptSync(secret, 'golden-spear-gbp-salt', 32);
}

function encryptPayload(plainText, secret) {
  if (!secret) return plainText;
  const iv = crypto.randomBytes(12);
  const key = deriveKey(secret);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return JSON.stringify({
    encrypted: true,
    iv: iv.toString('hex'),
    tag: tag.toString('hex'),
    data: encrypted.toString('hex'),
  });
}

function decryptPayload(rawText, secret) {
  const parsed = JSON.parse(rawText);
  if (!parsed || !parsed.encrypted) return parsed;
  if (!secret) {
    throw new Error('TOKEN_ENCRYPTION_SECRET is required to decrypt stored OAuth tokens.');
  }
  const key = deriveKey(secret);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(parsed.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(parsed.tag, 'hex'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(parsed.data, 'hex')),
    decipher.final(),
  ]);
  return JSON.parse(decrypted.toString('utf8'));
}

export async function readTokens() {
  try {
    const raw = await fs.readFile(TOKENS_FILE, 'utf8');
    return decryptPayload(raw, process.env.TOKEN_ENCRYPTION_SECRET);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

export async function writeTokens(tokenData) {
  await ensureDataDir();
  const serialized = JSON.stringify(tokenData, null, 2);
  const payload = encryptPayload(serialized, process.env.TOKEN_ENCRYPTION_SECRET);
  await fs.writeFile(TOKENS_FILE, payload, { encoding: 'utf8', mode: 0o600 });
}

export async function clearTokens() {
  try {
    await fs.unlink(TOKENS_FILE);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
}

const EMPTY_CACHE = {
  locationName: null,
  locationTitle: null,
  mapsUri: null,
  newReviewUri: null,
  averageRating: null,
  totalReviewCount: 0,
  reviews: [],
  lastSyncedAt: null,
  lastError: null,
};

export async function readReviewsCache() {
  try {
    const raw = await fs.readFile(CACHE_FILE, 'utf8');
    return { ...EMPTY_CACHE, ...JSON.parse(raw) };
  } catch (err) {
    if (err.code === 'ENOENT') return { ...EMPTY_CACHE };
    throw err;
  }
}

export async function writeReviewsCache(cacheData) {
  await ensureDataDir();
  const merged = { ...EMPTY_CACHE, ...cacheData };
  await fs.writeFile(CACHE_FILE, JSON.stringify(merged, null, 2), { encoding: 'utf8' });
  return merged;
}

export async function clearReviewsCache() {
  try {
    await fs.unlink(CACHE_FILE);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
}
