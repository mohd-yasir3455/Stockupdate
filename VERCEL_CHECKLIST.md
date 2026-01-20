# Vercel Setup Checklist ✅

## Pre-Deployment
- [x] Build works locally: `npm run build` ✓
- [x] `.gitignore` created (excludes .env files)
- [x] `vercel.json` configured for Vite
- [x] `package.json` has correct scripts
- [x] `.env.local.example` documents required variables
- [x] DEPLOYMENT.md guide created

## Before Pushing to Git
- [ ] Get Finnhub API key from https://finnhub.io/register
- [ ] Create `.env.local` with your API key (NOT committed)
- [ ] Test locally: `npm run dev`
- [ ] Verify prices show correctly in Portfolio
- [ ] Run `npm run build` to test production build

## Git & Vercel Setup
- [ ] Initialize git: `git init && git add . && git commit -m "Initial"`
- [ ] Push to GitHub
- [ ] Go to https://vercel.com/new
- [ ] Import your GitHub repository
- [ ] Framework: Auto-detect (Vite)
- [ ] Add environment variable:
  - **Key**: `VITE_FINNHUB_API_KEY`
  - **Value**: Your Finnhub API key
- [ ] Click "Deploy"

## Post-Deployment
- [ ] Visit your Vercel URL
- [ ] Open DevTools Console (F12)
- [ ] Look for "✅ Using: Real API Key" message
- [ ] Test buying a stock - price should be live
- [ ] Portfolio should persist on refresh

## If Something Goes Wrong
1. Check build logs in Vercel dashboard
2. Verify API key is set in Vercel → Settings → Environment Variables
3. Check browser console for API errors
4. See DEPLOYMENT.md troubleshooting section

## Files Included for Vercel
- `vercel.json` - Vercel configuration
- `package.json` - Build and dev scripts
- `.gitignore` - Prevents committing secrets
- `DEPLOYMENT.md` - Detailed deployment guide
- `dist/` - Production build (auto-generated)

---
Your app is **ready for Vercel deployment!** 🚀
