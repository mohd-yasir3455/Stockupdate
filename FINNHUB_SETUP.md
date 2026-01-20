# Setup Real Stock API (Finnhub)

## Get Free API Key (1 minute)

1. Go to https://finnhub.io/register
2. Sign up (free account, no credit card needed)
3. Copy your **API Key** from the dashboard
4. Create `.env.local` file in the project root:

```bash
VITE_FINNHUB_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual Finnhub API key.

## Features

✅ **Real stock prices** from Finnhub (updated during market hours)  
✅ **US Stocks**: AAPL, GOOGL, MSFT, AMZN, TSLA, META, NVDA, etc.  
✅ **Indian Stocks (NSE)**: INFY, TCS, RELIANCE, HDFC, ICICIBANK, etc.  
✅ **Smart Caching**: 10-minute cache to stay within free tier limits  
✅ **Fallback**: Uses mock data if API fails or rate limit hit  
✅ **No Backend Needed**: Works directly on Vercel with environment variables  

## Free Tier Limits

- **60 API calls/minute** (plenty for a portfolio tracker)
- **Unlimited data points** per call
- **No credit card required**

## For Vercel Deployment

1. Go to your Vercel project settings
2. Add environment variable:
   - Name: `VITE_FINNHUB_API_KEY`
   - Value: Your Finnhub API key
3. Deploy - it will use the API key automatically

## Test Locally

```bash
# Create .env.local
echo "VITE_FINNHUB_API_KEY=YOUR_KEY_HERE" > .env.local

# Start dev server
npm run dev

# Open http://localhost:5173
# Try buying Indian stocks like INFY, TCS, RELIANCE
```

## Troubleshooting

- **"No price data"?** Market might be closed. Finnhub updates during trading hours.
- **Rate limit hit?** Wait 1 minute, or refresh. Cache will serve old prices.
- **API key not working?** Check `.env.local` file exists and has correct key.

---

**Questions?** Check Finnhub docs: https://finnhub.io/docs/api/quote
