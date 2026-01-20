# Vercel Deployment Guide

## Prerequisites
- Node.js 16+ installed
- Git repository initialized
- Finnhub API key (free tier from https://finnhub.io/register)
- Vercel account (free at https://vercel.com)

## Steps to Deploy

### 1. Get Your Finnhub API Key
1. Go to https://finnhub.io/register
2. Sign up for a free account
3. Copy your API key from the dashboard

### 2. Push to Git
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

### 3. Deploy to Vercel
#### Option A: Using Vercel CLI (Recommended)
```bash
npm install -g vercel
vercel
```
- Select "Y" to create a new project
- Select "Y" to link to existing git repo
- Set environment variable when prompted:
  - `VITE_FINNHUB_API_KEY` = your Finnhub API key

#### Option B: Using Vercel Dashboard
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Framework: Select "Vite"
4. Add environment variable:
   - Name: `VITE_FINNHUB_API_KEY`
   - Value: Your Finnhub API key (paste from step 1)
5. Click "Deploy"

### 4. Verify Deployment
- Your app will be live at `https://your-project-name.vercel.app`
- Check browser console for API status
- Try adding stocks to portfolio - prices should display in real-time

## Environment Variables

The app requires:
- `VITE_FINNHUB_API_KEY`: Your Finnhub API key (free tier allows 60 calls/minute)

These are automatically picked up from Vercel environment settings.

## Performance Notes
- Caching: Stock prices are cached for 10 minutes to stay within free tier rate limits
- First load may take a few seconds as data is fetched
- Browser console shows API status and any errors

## Troubleshooting

### "API Status: ❌ invalid"
- Check that `VITE_FINNHUB_API_KEY` is set correctly in Vercel environment
- Verify the key is not expired or revoked on Finnhub dashboard

### Prices not updating
- Check browser console (F12 → Console) for API errors
- Ensure cache is cleared or wait 10 minutes for cache to expire
- Verify Finnhub API key has not hit rate limit (60 calls/min)

### Build fails
- Ensure `npm run build` works locally: `npm run build`
- Check for any missing environment variables
- Review build logs in Vercel dashboard

## Redeploy After Changes
```bash
git add .
git commit -m "Update"
git push origin main
```
Vercel will automatically redeploy when changes are pushed to main branch.

## Additional Resources
- Finnhub API Docs: https://finnhub.io/docs/api
- Vite Docs: https://vitejs.dev
- Vercel Docs: https://vercel.com/docs
