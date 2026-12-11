import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createGoogleAuthUrl,
  exchangeCodeForTokens,
  fetchGoogleReviewsForLocation,
  getOAuthConfigStatus,
  listVerifiedLocations,
  verifyOAuthState,
} from './googleBusinessService.js';
import {
  clearReviewsCache,
  clearTokens,
  readReviewsCache,
  readTokens,
  writeReviewsCache,
} from './store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 4000;
const FRONTEND_URL = (process.env.FRONTEND_URL || 'http://127.0.0.1:5173').replace(/\/$/, '');
const SYNC_INTERVAL_MINUTES = Math.max(5, Number(process.env.REVIEWS_SYNC_INTERVAL_MINUTES) || 30);
const SYNC_INTERVAL_MS = SYNC_INTERVAL_MINUTES * 60 * 1000;

let activeSyncPromise = null;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

function getPublicLinks(cache) {
  const defaultMapUrl =
    process.env.GOOGLE_REVIEWS_URL ||
    'https://www.google.com/maps/search/?api=1&query=GOLDEN+SPEAR+Chinnavedampatti+Coimbatore';
  const defaultWriteUrl = process.env.GOOGLE_WRITE_REVIEW_URL || defaultMapUrl;

  return {
    reviewsUrl: cache?.mapsUri || defaultMapUrl,
    writeReviewUrl: cache?.newReviewUri || defaultWriteUrl,
  };
}

async function syncReviewsFromGoogle() {
  if (activeSyncPromise) return activeSyncPromise;

  activeSyncPromise = (async () => {
    const cache = await readReviewsCache();
    const targetLocation = cache.locationName || process.env.GOOGLE_LOCATION_NAME;

    if (!targetLocation) {
      throw new Error('No Google Business Profile location selected yet.');
    }

    try {
      const result = await fetchGoogleReviewsForLocation(targetLocation);
      return await writeReviewsCache({
        ...cache,
        locationName: targetLocation,
        averageRating: result.averageRating,
        totalReviewCount: result.totalReviewCount,
        reviews: result.reviews,
        lastSyncedAt: new Date().toISOString(),
        lastError: null,
      });
    } catch (err) {
      await writeReviewsCache({
        ...cache,
        lastError: err.message,
      });
      throw err;
    }
  })().finally(() => {
    activeSyncPromise = null;
  });

  return activeSyncPromise;
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'golden-spear-reviews-api', timestamp: new Date().toISOString() });
});

app.get('/api/auth/status', async (req, res) => {
  try {
    const config = getOAuthConfigStatus();
    const tokens = await readTokens();
    const cache = await readReviewsCache();

    res.json({
      configured: config.configured,
      missingEnvVars: config.missingEnvVars,
      connected: Boolean(tokens?.refresh_token || tokens?.access_token),
      locationName: cache.locationName || process.env.GOOGLE_LOCATION_NAME || null,
      locationTitle: cache.locationTitle || null,
      lastSyncedAt: cache.lastSyncedAt || null,
      lastError: cache.lastError || null,
      syncIntervalMinutes: SYNC_INTERVAL_MINUTES,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reviews', async (req, res) => {
  try {
    const config = getOAuthConfigStatus();
    const tokens = await readTokens();
    const connected = Boolean(tokens?.refresh_token || tokens?.access_token);
    let cache = await readReviewsCache();

    // Auto-refresh in the background if connected and cache is stale
    if (connected && (cache.locationName || process.env.GOOGLE_LOCATION_NAME)) {
      const lastSyncMs = cache.lastSyncedAt ? new Date(cache.lastSyncedAt).getTime() : 0;
      const isStale = !lastSyncMs || Date.now() - lastSyncMs > SYNC_INTERVAL_MS;
      if (isStale && !activeSyncPromise) {
        syncReviewsFromGoogle().catch((err) => {
          console.error('[GoogleReviews] Background sync error:', err.message);
        });
      }
    }

    const links = getPublicLinks(cache);
    let statusMessage = null;

    if (!config.configured) {
      statusMessage =
        'Google Business Profile API credentials are not configured on the server yet.';
    } else if (!connected) {
      statusMessage =
        'Verified Google Business Profile is not connected yet. Connect via Owner Settings to auto-sync live customer reviews.';
    } else if (!cache.locationName && !process.env.GOOGLE_LOCATION_NAME) {
      statusMessage = 'Google account connected. Please select the GOLDEN SPEAR business location.';
    } else if (cache.lastError && cache.reviews.length === 0) {
      statusMessage = `Unable to fetch Google reviews right now: ${cache.lastError}`;
    }

    res.json({
      configured: config.configured,
      connected,
      locationTitle: cache.locationTitle || 'GOLDEN SPEAR',
      averageRating: cache.averageRating,
      totalReviewCount: cache.totalReviewCount,
      reviews: cache.reviews,
      lastSyncedAt: cache.lastSyncedAt,
      syncInProgress: Boolean(activeSyncPromise),
      statusMessage,
      ...links,
    });
  } catch (err) {
    res.status(500).json({
      configured: false,
      connected: false,
      averageRating: null,
      totalReviewCount: 0,
      reviews: [],
      statusMessage: 'Unable to load Google reviews service right now.',
      ...getPublicLinks(null),
    });
  }
});

app.post('/api/reviews/sync', async (req, res) => {
  try {
    const updatedCache = await syncReviewsFromGoogle();
    res.json({
      ok: true,
      lastSyncedAt: updatedCache.lastSyncedAt,
      averageRating: updatedCache.averageRating,
      totalReviewCount: updatedCache.totalReviewCount,
      reviewCountFetched: updatedCache.reviews.length,
    });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get('/api/auth/google', (req, res) => {
  try {
    const authUrl = createGoogleAuthUrl();
    res.redirect(authUrl);
  } catch (err) {
    res.redirect(
      `${FRONTEND_URL}/?google_auth=error&message=${encodeURIComponent(err.message)}#reviews`
    );
  }
});

app.get('/api/auth/google/callback', async (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return res.redirect(
      `${FRONTEND_URL}/?google_auth=error&message=${encodeURIComponent(String(error))}#reviews`
    );
  }

  if (!verifyOAuthState(String(state || ''))) {
    return res.redirect(
      `${FRONTEND_URL}/?google_auth=error&message=${encodeURIComponent(
        'Invalid or expired OAuth state. Please try connecting again.'
      )}#reviews`
    );
  }

  try {
    await exchangeCodeForTokens(String(code || ''));
    const locations = await listVerifiedLocations();
    const envLocation = process.env.GOOGLE_LOCATION_NAME;
    const matched =
      locations.find((l) => l.locationName === envLocation) ||
      (locations.length === 1 ? locations[0] : null);

    if (matched) {
      const existingCache = await readReviewsCache();
      await writeReviewsCache({
        ...existingCache,
        locationName: matched.locationName,
        locationTitle: matched.title,
        mapsUri: matched.mapsUri,
        newReviewUri: matched.newReviewUri,
        lastError: null,
      });
      await syncReviewsFromGoogle();
      return res.redirect(`${FRONTEND_URL}/?google_auth=connected#reviews`);
    }

    return res.redirect(`${FRONTEND_URL}/?google_auth=select_location#reviews`);
  } catch (err) {
    return res.redirect(
      `${FRONTEND_URL}/?google_auth=error&message=${encodeURIComponent(err.message)}#reviews`
    );
  }
});

app.get('/api/auth/locations', async (req, res) => {
  try {
    const locations = await listVerifiedLocations();
    res.json({ locations });
  } catch (err) {
    res.status(400).json({ error: err.message, locations: [] });
  }
});

app.post('/api/auth/select-location', async (req, res) => {
  try {
    const { locationName, title, mapsUri, newReviewUri } = req.body || {};
    if (!locationName) {
      return res.status(400).json({ error: 'locationName is required.' });
    }

    const existingCache = await readReviewsCache();
    await writeReviewsCache({
      ...existingCache,
      locationName,
      locationTitle: title || 'GOLDEN SPEAR',
      mapsUri: mapsUri || null,
      newReviewUri: newReviewUri || null,
      lastError: null,
    });

    const synced = await syncReviewsFromGoogle();
    return res.json({
      ok: true,
      locationName: synced.locationName,
      lastSyncedAt: synced.lastSyncedAt,
      totalReviewCount: synced.totalReviewCount,
    });
  } catch (err) {
    return res.status(400).json({ ok: false, error: err.message });
  }
});

app.post('/api/auth/disconnect', async (req, res) => {
  try {
    await clearTokens();
    await clearReviewsCache();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Optional static production serving when dist/ exists
const distDir = path.join(__dirname, '..', 'dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '127.0.0.1', async () => {
  console.log(`[GOLDEN SPEAR API] Listening on http://127.0.0.1:${PORT}`);

  // Periodic background synchronization
  setInterval(async () => {
    try {
      const tokens = await readTokens();
      const cache = await readReviewsCache();
      if (tokens && (cache.locationName || process.env.GOOGLE_LOCATION_NAME)) {
        await syncReviewsFromGoogle();
        console.log('[GoogleReviews] Scheduled sync completed.');
      }
    } catch (err) {
      console.error('[GoogleReviews] Scheduled sync failed:', err.message);
    }
  }, SYNC_INTERVAL_MS);

  // Startup sync if already connected
  try {
    const tokens = await readTokens();
    const cache = await readReviewsCache();
    if (tokens && (cache.locationName || process.env.GOOGLE_LOCATION_NAME)) {
      await syncReviewsFromGoogle();
      console.log('[GoogleReviews] Startup sync completed.');
    }
  } catch (err) {
    console.warn('[GoogleReviews] Startup sync skipped:', err.message);
  }
});
