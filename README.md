# Activ8tion — Power of 8 Tracker

A React app for tracking pupil progress across the Power of 8 framework.

## Deploy to Vercel (15 minutes, free)

### Step 1 — Get the code onto GitHub
1. Go to [github.com](https://github.com) and sign in (or create a free account)
2. Click **New repository** → name it `activ8tion-tracker` → click **Create repository**
3. Upload all the files from this folder (drag and drop the whole folder)

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click **Add New → Project**
3. Select your `activ8tion-tracker` repository
4. Vercel auto-detects Vite/React — just click **Deploy**
5. Done. You'll get a live URL like `activ8tion-tracker.vercel.app`

### Step 3 — Custom domain (optional)
In Vercel → Settings → Domains, add your own domain if you have one.

## Local development
```bash
npm install
npm run dev
```
Then open http://localhost:5173

## What's in the app
- **Pupils** — overview of all pupils with latest scores across all 8 steps
- **Log session** — record a session for any pupil with 1/2/3 ratings per step
- **Dashboard** — individual pupil view with dot plot (baseline vs current), stats, and session log
- **Group overview** — all pupils side by side for the selected term

## Data
All data is stored in your browser's localStorage. To share data across devices or staff, the next step would be connecting a database (Supabase free tier recommended).
