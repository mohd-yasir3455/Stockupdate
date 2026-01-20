import React, { useState, useEffect } from 'react'
import { BiTrendingUp, BiTrendingDown } from 'react-icons/bi'
import { fetchStockPrices } from '../utils/stockApi'

const STOCK_SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX']

const FALLBACK_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 185.42, change: 2.3, changePercent: 1.2 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.58, change: -1.5, changePercent: -1.0 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 5.2, changePercent: 1.4 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.72, change: 3.1, changePercent: 1.8 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84, change: -8.5, changePercent: -3.4 },
  { symbol: 'META', name: 'Meta Platforms', price: 512.58, change: 12.3, changePercent: 2.5 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 847.92, change: 21.5, changePercent: 2.6 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 456.78, change: 7.2, changePercent: 1.6 }
]

export default function StockList() {
  const [stocks, setStocks] = useState(FALLBACK_STOCKS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStocks = async () => {
      setLoading(true)
      const data = await fetchStockPrices(STOCK_SYMBOLS)
      setStocks(data && data.length > 0 ? data : FALLBACK_STOCKS)
      setLoading(false)
    }
    loadStocks()
  }, [])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white mb-4">Market Highlights</h2>
      
      <div className="space-y-3">
        {stocks.map(stock => {
          const isUp = stock.change >= 0
          return (
            <div key={stock.symbol} className="bg-slate-700 rounded-lg p-4 hover:bg-slate-600 transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-white">{stock.symbol}</p>
                  <p className="text-xs text-gray-400">{stock.name}</p>
                </div>
                <div className={`flex items-center gap-1 ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                  {isUp ? <BiTrendingUp size={16} /> : <BiTrendingDown size={16} />}
                </div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-lg font-semibold text-white">${stock.price.toFixed(2)}</span>
                <span className={`text-sm font-medium ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                  {isUp ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(1)}%)
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
