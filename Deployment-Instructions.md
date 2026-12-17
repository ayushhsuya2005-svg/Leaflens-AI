# LeafLens AI — GitHub & Deployment Guide

## ⚠️ Model File Size — IMPORTANT

`model_original.h5` (~800KB) is fine for GitHub (under 100MB limit).
`model.h5` (2.2MB) is also fine.

Both can be pushed to GitHub directly.

---

## Step 1: GitHub Setup

### 1.1 Install Git (if not installed)
Download from: https://git-scm.com/download/win
Run installer → keep all defaults → Finish.

### 1.2 Configure Git (one-time)
```
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### 1.3 Create GitHub Repo
Go to → https://github.com/new
- Repository name: `leaflens-ai`
- Description: `AI-powered potato plant disease detector using CNN`
- Public ✅
- Do NOT add README/gitignore (we'll push our own)
- Click: **Create repository**

### 1.4 Push Project to GitHub
Run these commands inside `C:\Users\INDIA TECHNOLOGY\Desktop\CNN Project`:

```bash
git init
git add .
git commit -m "🌿 Initial commit — LeafLens AI plant disease detector"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/leaflens-ai.git
git push -u origin main
```

---

## Step 2: Deploy Backend → Render (Free)

1. Go to https://render.com → Sign up with GitHub
2. Click **New → Web Service**
3. Connect your `leaflens-ai` GitHub repo
4. Settings:
   - **Name:** `leaflens-ai-backend`
   - **Root Directory:** `backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port 10000`
5. Click **Create Web Service**
6. Wait ~5 min for deploy → copy your URL like:
   `https://leaflens-ai-backend.onrender.com`

---

## Step 3: Update Frontend API URL

Once backend is deployed, update `frontend/src/App.jsx` line 11:

```js
// Change this:
const API_URL = 'http://127.0.0.1:10000/predict';

// To your Render URL:
const API_URL = 'https://leaflens-ai-backend.onrender.com/predict';
```

Commit and push this change.

---

## Step 4: Deploy Frontend → Vercel (Free)

1. Go to https://vercel.com → Sign up with GitHub
2. Click **New Project** → Import `leaflens-ai`
3. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**
5. Your live URL: `https://leaflens-ai.vercel.app`

---

## 🎉 Result
- **Frontend:** https://leaflens-ai.vercel.app
- **Backend API:** https://leaflens-ai-backend.onrender.com
