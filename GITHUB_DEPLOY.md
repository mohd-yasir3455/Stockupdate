# GitHub Deployment Guide

Your code is ready to push to GitHub! Follow these steps:

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `stock-dashboard` (or any name you prefer)
3. Description: "Stock trading dashboard with real Finnhub API integration"
4. Choose "Public" (to deploy on Vercel free tier)
5. Do NOT initialize with README, .gitignore, or license (you already have these)
6. Click "Create repository"

## Step 2: Copy Your Repository URL

After creating, GitHub will show you commands. Copy your repository URL:
- Format: `https://github.com/YOUR-USERNAME/stock-dashboard.git`
- Or with SSH: `git@github.com:YOUR-USERNAME/stock-dashboard.git`

## Step 3: Push to GitHub

Run these commands in your terminal:

```bash
cd /home/yasir/Desktop/General/Yasir/StockUpdate
git remote add origin https://github.com/YOUR-USERNAME/stock-dashboard.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## Step 4: Verify on GitHub

1. Go to your GitHub repository URL
2. You should see all your files uploaded
3. Your .env.local file should NOT be visible (protected by .gitignore)

## Step 5: Deploy to Vercel (from GitHub)

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Paste your GitHub repository URL
4. Select Vite as framework
5. Add environment variable:
   - **Name**: `VITE_FINNHUB_API_KEY`
   - **Value**: `d5nlas9r01ql6sfs8tc0d5nlas9r01ql6sfs8tcg`
6. Click "Deploy"

Your app will be live in minutes! 🚀

## Troubleshooting

**"Permission denied (publickey)"**
- Use HTTPS instead of SSH:
  ```bash
  git remote remove origin
  git remote add origin https://github.com/YOUR-USERNAME/stock-dashboard.git
  ```

**"repository not found"**
- Make sure you created the GitHub repo first
- Double-check your username in the URL

**Files showing in GitHub but shouldn't**
- Your .env.local is safely ignored ✅
- node_modules and dist are also ignored ✅

## Future Updates

After making changes locally:
```bash
git add .
git commit -m "Your message here"
git push origin main
```

Vercel will automatically redeploy when you push to main! ✨
