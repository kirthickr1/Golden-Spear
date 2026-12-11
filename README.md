# GOLDEN SPEAR — Precision CNC Machining & VMC Engineering

Official corporate website for **GOLDEN SPEAR**, built with React, Vite, modern CSS, and a secure Node.js/Express backend for automated **Google Business Profile Reviews** synchronization.

## Project Structure

- `src/` — React frontend (Hero, About, 8 Services, Filterable Gallery, Why Choose Us, Machinery, Google Reviews Carousel, Contact Form & Footer)
- `server/` — Secure Express backend handling Google OAuth 2.0, token refresh, server-side caching, and scheduled Google Business Profile Reviews synchronization
- `public/images/` — Local optimized brand logo and CNC/VMC imagery

## Google Business Profile Reviews Setup

1. **Create Google Cloud Project & Enable APIs**
   In the [Google Cloud Console](https://console.cloud.google.com/), enable:
   - **My Business Account Management API**
   - **My Business Business Information API**
   - **Google My Business API** (v4 Reviews endpoint — note: requires Google Business Profile API access approval for your Google Cloud project)

2. **Configure OAuth 2.0 Credentials**
   - Create an **OAuth 2.0 Client ID** (Application type: **Web application**).
   - Add Authorized Redirect URI:
     - Development: `http://127.0.0.1:5173/api/auth/google/callback`
     - Production: `https://your-domain.com/api/auth/google/callback`

3. **Set Environment Variables**
   Copy `.env.example` to `.env` and set your credentials (never commit `.env` or expose `GOOGLE_CLIENT_SECRET` to the browser):
   ```env
   PORT=4000
   FRONTEND_URL=http://127.0.0.1:5173
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret
   GOOGLE_REDIRECT_URI=http://127.0.0.1:5173/api/auth/google/callback
   REVIEWS_SYNC_INTERVAL_MINUTES=30
   ```

4. **Run Backend & Frontend**
   Start the secure backend server:
   ```powershell
   npm.cmd run server
   ```
   Start the Vite frontend (which proxies `/api` to `http://127.0.0.1:4000`):
   ```powershell
   npm.cmd run dev
   ```

5. **Connect Verified Profile**
   Scroll to **What Our Customers Say** -> click **Owner: Google Profile Sync** -> click **Connect Google Business Profile** and authorize with the Google account managing the verified GOLDEN SPEAR Business Profile. Once connected, reviews sync automatically on startup and every `REVIEWS_SYNC_INTERVAL_MINUTES` minutes, sorted newest first.

## Enquiry Form

Customer enquiries submitted via the **Contact Us** form compose an email directly to `gsgoldenspear@gmail.com` (`Subject: New Business Enquiry - GOLDEN SPEAR`) with all project details, alongside a one-click Gmail compose link and clipboard copy fallback.
