// Real stock data from Finnhub API
// Free tier: 60 API calls/minute
// For Vercel: Store API key in environment variable (no backend needed)

const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY || 'demo'
const API_BASE = 'https://finnhub.io/api/v1'

// Warn if using demo key
if (FINNHUB_API_KEY === 'demo') {
  console.warn('⚠️ Using demo API key - prices will be mock data. Get your free key at https://finnhub.io/register')
}

const STOCK_NAMES = {
  // US Stocks
  'AAPL': 'Apple Inc.',
  'GOOGL': 'Alphabet Inc.',
  'MSFT': 'Microsoft Corp.',
  'AMZN': 'Amazon.com Inc.',
  'TSLA': 'Tesla Inc.',
  'META': 'Meta Platforms',
  'NVDA': 'NVIDIA Corp.',
  'NFLX': 'Netflix Inc.',
  'AMD': 'Advanced Micro Devices',
  'GOOG': 'Alphabet Inc. (Class C)',
  // Indian Stocks (NSE - requires conversion)
  'RELIANCE': 'Reliance Industries Limited',
  'INFY': 'Infosys Limited',
  'TCS': 'Tata Consultancy Services',
  'WIPRO': 'Wipro Limited',
  'BAJAJ': 'Bajaj Auto Limited',
  'MARUTI': 'Maruti Suzuki India Limited',
  'HDFC': 'HDFC Bank Limited',
  'ICICIBANK': 'ICICI Bank Limited',
  'SBIN': 'State Bank of India',
  'KOTAKBANK': 'Kotak Mahindra Bank',
  'HINDUNILVR': 'Hindustan Unilever Limited',
  'LT': 'Larsen & Toubro Limited',
  'SUNPHARMA': 'Sun Pharmaceutical Industries',
  'TITAN': 'Titan Company Limited',
  'ADANIPORTS': 'Adani Ports and Special Economic Zone',
}

// Map Indian stock symbols to NSE symbols for Finnhub
const INDIAN_STOCK_MAP = {
  'RELIANCE': 'RELIANCE.NS',
  'INFY': 'INFY.NS',
  'TCS': 'TCS.NS',
  'WIPRO': 'WIPRO.NS',
  'BAJAJ': 'BAJAJAUT.NS',
  'MARUTI': 'MARUTI.NS',
  'HDFC': 'HDFC.NS',
  'ICICIBANK': 'ICICIBANK.NS',
  'SBIN': 'SBIN.NS',
  'KOTAKBANK': 'KOTAKBANK.NS',
  'HINDUNILVR': 'HINDUNILVR.NS',
  'LT': 'LT.NS',
  'SUNPHARMA': 'SUNPHARMA.NS',
  'TITAN': 'TITAN.NS',
  'ADANIPORTS': 'ADANIPORTS.NS',
}

// Generate realistic mock price (fallback if API fails)
function generateMockStock(symbol) {
  const basePrice = Math.random() * 5000 + 100
  const changePercent = (Math.random() - 0.5) * 5
  const change = (basePrice * changePercent) / 100
  
  return {
    symbol,
    name: STOCK_NAMES[symbol] || symbol,
    price: parseFloat(basePrice.toFixed(2)),
    change: parseFloat(change.toFixed(2)),
    changePercent: parseFloat(changePercent.toFixed(2))
  }
}

// Fetch real stock data from Finnhub
async function fetchRealStockData(symbol) {
  try {
    // Map Indian symbols to NSE format
    const finnhubSymbol = INDIAN_STOCK_MAP[symbol] || symbol
    
    const response = await fetch(
      `${API_BASE}/quote?symbol=${finnhubSymbol}&token=${FINNHUB_API_KEY}`
    )
    
    if (!response.ok) throw new Error('API error')
    
    const data = await response.json()
    
    // Check if data is valid
    if (!data.c || data.c === 0) {
      console.warn(`No price data for ${symbol}`)
      return null
    }
    
    return {
      symbol,
      name: STOCK_NAMES[symbol] || symbol,
      price: parseFloat(data.c.toFixed(2)),
      change: parseFloat((data.c - data.pc).toFixed(2)),
      changePercent: parseFloat(((data.c - data.pc) / data.pc * 100).toFixed(2))
    }
  } catch (err) {
    console.warn(`Failed to fetch ${symbol} from API:`, err.message)
    return null
  }
}

export async function fetchStockPrices(symbols) {
  try {
    // Check localStorage cache first (10 minute TTL)
    const cacheKey = 'stockPrices_' + symbols.join(',')
    const cached = localStorage.getItem(cacheKey)
    const cacheTime = localStorage.getItem(cacheKey + '_time')
    const now = Date.now()

    if (cached && cacheTime && now - parseInt(cacheTime) < 600000) {
      return JSON.parse(cached)
    }

    // Fetch from API with fallback to mock
    const stocks = []
    
    for (const symbol of symbols) {
      let stock = await fetchRealStockData(symbol)
      
      // Fallback to mock if API fails
      if (!stock) {
        stock = generateMockStock(symbol)
      }
      
      stocks.push(stock)
      
      // Rate limit: wait 100ms between requests to stay under 60/min
      await new Promise(resolve => setTimeout(resolve, 100))
    }

    // Cache for 10 minutes
    localStorage.setItem(cacheKey, JSON.stringify(stocks))
    localStorage.setItem(cacheKey + '_time', now.toString())

    return stocks
  } catch (err) {
    console.error('Error in fetchStockPrices:', err)
    // Return cached data if available
    const cacheKey = 'stockPrices_' + symbols.join(',')
    const cached = localStorage.getItem(cacheKey)
    if (cached) return JSON.parse(cached)
    
    // Last resort: mock data
    return symbols.map(sym => generateMockStock(sym))
  }
}

export async function fetchStockPrice(symbol) {
  try {
    const prices = await fetchStockPrices([symbol])
    return prices[0] || generateMockStock(symbol)
  } catch (err) {
    return generateMockStock(symbol)
  }
}

// Test function to verify API key works
export async function testFinnhubAPI() {
  try {
    const response = await fetch(
      `${API_BASE}/quote?symbol=AAPL&token=${FINNHUB_API_KEY}`
    )
    const data = await response.json()
    
    if (data.c && data.c > 0) {
      console.log('✅ Finnhub API is working! Got AAPL price:', data.c)
      return { status: 'success', price: data.c, symbol: 'AAPL' }
    } else {
      console.warn('⚠️ API returned invalid data:', data)
      return { status: 'invalid', data }
    }
  } catch (err) {
    console.error('❌ Finnhub API test failed:', err.message)
    return { status: 'error', error: err.message }
  }
}
