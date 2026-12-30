# KC Ceylon Tours — Website & Content Management Portal

> **Discover the Soul of Sri Lanka.**
> Luxury destination travel web application & Content Management Portal built with **Next.js (App Router, TypeScript, Tailwind CSS)**, **Node.js + Express (TypeScript)**, **MongoDB**, **Pluggable Local / Cloudinary / Cloudflare R2 Media Storage**, and **GitHub Actions CI/CD**.

## Quick Start (Runs Immediately Out of the Box)

```bash
# Start both the Express API (port 5000) and Next.js Web + CMS (port 3000)
npm run dev
```

- **Public Website:** `http://localhost:3000`
- **Content Management Portal (CMS):** `http://localhost:3000/admin`
  - Default dev login: `admin@kcceylontours.com` / `KCCeylon@2026`
- **API Health Check:** `http://localhost:5000/api/health`

*(When `MONGODB_URI` is empty in `api/.env`, the backend automatically boots an embedded local MongoDB instance and seeds all tours, destinations, activities, testimonials, and sample photos/videos so you can test the entire platform immediately.)*

## Connecting Production Cloud Services

### 1. MongoDB Atlas (Free M0 Tier)
Add your connection string to `api/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/kc_ceylon_tours?retryWrites=true&w=majority
```

### 2. Media Storage — Cloudinary (Free) or Cloudflare R2 (Free 10GB + $0 Bandwidth)
Switch `STORAGE_PROVIDER` in `api/.env`:
```env
# Option A: Cloudinary
STORAGE_PROVIDER=cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Option B: Cloudflare R2
STORAGE_PROVIDER=r2
R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_access_key
R2_SECRET_ACCESS_KEY=your_secret_key
R2_BUCKET_NAME=kc-ceylon-media
R2_PUBLIC_BASE_URL=https://pub-xxxx.r2.dev
```

### 3. GitHub Actions CI/CD Secrets
In your GitHub repository **Settings → Secrets and variables → Actions**, add:
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (for automatic Next.js deploys)
- `RENDER_DEPLOY_HOOK_URL` (for automatic Express API deploys)
