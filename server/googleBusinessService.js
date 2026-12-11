import crypto from 'node:crypto';
import { readTokens, writeTokens } from './store.js';

const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const GBP_ACCOUNTS_BASE = 'https://mybusinessaccountmanagement.googleapis.com/v1';
const GBP_INFO_BASE = 'https://mybusinessbusinessinformation.googleapis.com/v1';
const GBP_REVIEWS_BASE = 'https://mybusiness.googleapis.com/v4';
const BUSINESS_MANAGE_SCOPE = 'https://www.googleapis.com/auth/business.manage';

const STAR_RATING_MAP = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

const pendingStates = new Map();

export function getOAuthConfigStatus() {
  const missing = [];
  if (!process.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID.includes('your-google-oauth')) {
    missing.push('GOOGLE_CLIENT_ID');
  }
  if (
    !process.env.GOOGLE_CLIENT_SECRET ||
    process.env.GOOGLE_CLIENT_SECRET.includes('your-google-oauth')
  ) {
    missing.push('GOOGLE_CLIENT_SECRET');
  }
  if (!process.env.GOOGLE_REDIRECT_URI) {
    missing.push('GOOGLE_REDIRECT_URI');
  }
  return {
    configured: missing.length === 0,
    missingEnvVars: missing,
  };
}

export function createGoogleAuthUrl() {
  const status = getOAuthConfigStatus();
  if (!status.configured) {
    throw new Error(`Missing Google OAuth credentials: ${status.missingEnvVars.join(', ')}`);
  }

  const state = crypto.randomBytes(24).toString('hex');
  pendingStates.set(state, Date.now() + 10 * 60 * 1000);

  // Clean expired states
  const now = Date.now();
  for (const [key, expiresAt] of pendingStates.entries()) {
    if (expiresAt < now) pendingStates.delete(key);
  }

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    response_type: 'code',
    scope: BUSINESS_MANAGE_SCOPE,
    access_type: 'offline',
    prompt: 'consent',
    include_granted_scopes: 'true',
    state,
  });

  return `${GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
}

export function verifyOAuthState(state) {
  if (!state || !pendingStates.has(state)) return false;
  const expiresAt = pendingStates.get(state);
  pendingStates.delete(state);
  return expiresAt >= Date.now();
}

export async function exchangeCodeForTokens(code) {
  const body = new URLSearchParams({
    code,
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    grant_type: 'authorization_code',
  });

  const response = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || data.error || 'Failed to exchange OAuth code.');
  }

  const existing = await readTokens();
  const saved = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || existing?.refresh_token || null,
    expires_at: Date.now() + (data.expires_in || 3600) * 1000,
    scope: data.scope,
    token_type: data.token_type,
    updated_at: new Date().toISOString(),
  };

  await writeTokens(saved);
  return saved;
}

export async function getValidAccessToken() {
  const tokens = await readTokens();
  if (!tokens) {
    throw new Error('Google Business Profile is not connected yet.');
  }

  const bufferMs = 60 * 1000;
  if (tokens.access_token && tokens.expires_at && tokens.expires_at - bufferMs > Date.now()) {
    return tokens.access_token;
  }

  if (!tokens.refresh_token) {
    throw new Error('OAuth refresh token missing. Please reconnect Google Business Profile.');
  }

  const status = getOAuthConfigStatus();
  if (!status.configured) {
    throw new Error(`Missing Google OAuth credentials: ${status.missingEnvVars.join(', ')}`);
  }

  const body = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET,
    refresh_token: tokens.refresh_token,
    grant_type: 'refresh_token',
  });

  const response = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || data.error || 'Failed to refresh Google access token.');
  }

  const updated = {
    ...tokens,
    access_token: data.access_token,
    expires_at: Date.now() + (data.expires_in || 3600) * 1000,
    updated_at: new Date().toISOString(),
  };

  await writeTokens(updated);
  return updated.access_token;
}

async function googleApiGet(url, accessToken) {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/json',
    },
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!response.ok) {
    const message =
      data?.error?.message || `Google API request failed with status ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    throw err;
  }

  return data;
}

export async function listVerifiedLocations() {
  const accessToken = await getValidAccessToken();
  const accountsData = await googleApiGet(`${GBP_ACCOUNTS_BASE}/accounts`, accessToken);
  const accounts = accountsData.accounts || [];

  const allLocations = [];
  for (const account of accounts) {
    const locUrl = `${GBP_INFO_BASE}/${account.name}/locations?readMask=name,title,metadata`;
    const locData = await googleApiGet(locUrl, accessToken);
    const locations = locData.locations || [];

    for (const loc of locations) {
      // Business Information API returns `locations/{locId}`; v4 Reviews API expects `accounts/{accId}/locations/{locId}`
      const fullResourceName = loc.name.startsWith('accounts/')
        ? loc.name
        : `${account.name}/${loc.name}`;

      allLocations.push({
        locationName: fullResourceName,
        title: loc.title || 'Verified Business Location',
        accountName: account.accountName || account.name,
        mapsUri: loc.metadata?.mapsUri || null,
        newReviewUri: loc.metadata?.newReviewUri || null,
        placeId: loc.metadata?.placeId || null,
      });
    }
  }

  return allLocations;
}

function normalizeReview(rawReview) {
  const numericRating = STAR_RATING_MAP[rawReview.starRating] || 0;
  return {
    reviewId: rawReview.reviewId || rawReview.name,
    reviewerName: rawReview.reviewer?.displayName || 'Google User',
    profilePhotoUrl: rawReview.reviewer?.profilePhotoUrl || null,
    rating: numericRating,
    comment: rawReview.comment || '',
    createTime: rawReview.createTime || null,
    updateTime: rawReview.updateTime || rawReview.createTime || null,
    replyComment: rawReview.reviewReply?.comment || null,
    replyUpdateTime: rawReview.reviewReply?.updateTime || null,
  };
}

export async function fetchGoogleReviewsForLocation(locationName) {
  if (!locationName) {
    throw new Error('No Google Business Profile location is selected.');
  }

  const accessToken = await getValidAccessToken();
  const reviews = [];
  let pageToken = null;
  let averageRating = null;
  let totalReviewCount = 0;

  // Fetch up to 3 pages (150 latest reviews) ordered newest first
  for (let page = 0; page < 3; page += 1) {
    const params = new URLSearchParams({
      pageSize: '50',
      orderBy: 'updateTime desc',
    });
    if (pageToken) params.set('pageToken', pageToken);

    const url = `${GBP_REVIEWS_BASE}/${locationName}/reviews?${params.toString()}`;
    const data = await googleApiGet(url, accessToken);

    if (typeof data.averageRating === 'number') {
      averageRating = data.averageRating;
    }
    if (typeof data.totalReviewCount === 'number') {
      totalReviewCount = data.totalReviewCount;
    }

    if (Array.isArray(data.reviews)) {
      reviews.push(...data.reviews.map(normalizeReview));
    }

    if (!data.nextPageToken) break;
    pageToken = data.nextPageToken;
  }

  // Ensure strict newest-first sorting by updateTime / createTime
  reviews.sort((a, b) => {
    const tA = new Date(a.updateTime || a.createTime || 0).getTime();
    const tB = new Date(b.updateTime || b.createTime || 0).getTime();
    return tB - tA;
  });

  return {
    averageRating,
    totalReviewCount,
    reviews,
  };
}
