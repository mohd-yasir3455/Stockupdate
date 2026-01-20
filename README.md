# Stock Dashboard - Vercel Ready

A responsive stock trading dashboard built with React, Vite, and Tailwind CSS.

## Features

- **Portfolio Management**: Buy/sell stocks and track holdings (persisted in localStorage)
- **Live Stock Data**: View major stock prices and daily changes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Zero Backend**: Frontend-only, perfect for Vercel deployment
- **Dark Theme**: Modern slate/dark theme for comfortable trading

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS v3
- **State**: React Hooks + localStorage
- **Icons**: React Icons
- **Deployment**: Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

1. Click on a stock symbol or type a custom symbol
2. Enter quantity and click Buy or Sell
3. Your holdings are saved to localStorage and persist on refresh
4. View portfolio summary on the left panel
5. Check market highlights on the right

## Stock Data

Uses **real-time stock prices** from Finnhub API with intelligent caching. 

### Setup Finnhub API Key

1. Create free account at [Finnhub.io](https://finnhub.io/register)
2. Copy your API key
3. Create `.env.local` file:
   ```
   VITE_FINNHUB_API_KEY=your_api_key_here
   ```

## Deploy to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions.

### Quick Deploy:
```bash
npm install -g vercel
vercel
```
Then set `VITE_FINNHUB_API_KEY` environment variable in Vercel dashboard.
   - [Alpha Vantage](https://www.alphavantage.co) - 5 API calls/min free
   - [Twelve Data](https://twelvedata.com) - 200 API calls/day free

2. **Option B**: Add a backend proxy (Node.js/Python) to Vercel for API rate limiting

3. Update `src/utils/stockApi.js` with your API key

## Deployment to Vercel

### Method 1: Git (Recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stock-dashboard.git
git push -u origin main

# 2. Go to https://vercel.com and import the repo
# Vercel will auto-detect Vite and deploy!
```

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, select "Next.js" build preset and it will work with Vite
```

### Method 3: Direct Upload

```bash
# Build first
npm run build

# Upload the 'dist' folder to Vercel or any static hosting
```

## Environment Variables

No environment variables needed for basic operation.

To add real API:
```bash
# Create .env.local
VITE_STOCK_API_KEY=your_api_key_here
```

Then update `src/utils/stockApi.js` to use the key.

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx      # Main layout
│   ├── Portfolio.jsx      # Holdings summary
│   ├── BuySellForm.jsx    # Trading interface
│   └── StockList.jsx      # Market highlights
├── utils/
│   └── stockApi.js        # Stock data fetching
├── App.jsx                # Root component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Notes

- Holdings are stored in **localStorage**, not a database
- Stock prices use mock data (realistic generated values)
- All data is client-side; no backend required
- Perfect for a personal portfolio tracker or learning project

---

**Ready to deploy?** Push to GitHub and connect to Vercel for instant deployment! 🚀
# stockupdate
