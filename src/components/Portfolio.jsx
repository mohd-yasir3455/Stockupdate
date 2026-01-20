import React, { useState, useEffect } from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { BiTrendingUp, BiTrendingDown } from 'react-icons/bi'
import { fetchStockPrices, testFinnhubAPI } from '../utils/stockApi'

export default function Portfolio({ assets, budget, onBudgetChange }) {
  const [prices, setPrices] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiStatus, setApiStatus] = useState(null)
  const [showDebug, setShowDebug] = useState(false)

  // Test API on component mount
  useEffect(() => {
    const checkAPI = async () => {
      const result = await testFinnhubAPI()
      setApiStatus(result)
    }
    checkAPI()
  }, [])

  useEffect(() => {
    if (Object.keys(assets).length === 0) {
      setPrices({})
      return
    }

    const fetchPrices = async () => {
      setLoading(true)
      const symbols = Object.keys(assets)
      const data = await fetchStockPrices(symbols)
      const priceMap = {}
      
      data.forEach(stock => {
        priceMap[stock.symbol] = {
          price: stock.price,
          change: stock.change,
          changePercent: stock.changePercent,
          name: stock.name
        }
      })
      
      setPrices(priceMap)
      setLoading(false)
    }

    fetchPrices()
  }, [assets])

  // Calculate metrics
  // Current market value of all holdings
  const currentValue = Object.entries(assets).reduce((sum, [symbol, holding]) => {
    const price = prices[symbol]?.price || 0
    const qty = typeof holding === 'object' ? holding.qty : holding
    return sum + price * qty
  }, 0)

  const oneDayReturns = Object.entries(assets).reduce((sum, [symbol, holding]) => {
    const stockData = prices[symbol]
    if (!stockData) return sum
    const qty = typeof holding === 'object' ? holding.qty : holding
    return sum + stockData.change * qty
  }, 0)

  const oneDayReturnPercent = currentValue > 0 
    ? (oneDayReturns / currentValue) * 100 
    : 0

  const totalBudgetSpent = 1000000 - budget
  // Total Returns = Current Value - Amount Invested
  const totalReturns = currentValue - totalBudgetSpent
  const totalReturnPercent = totalBudgetSpent > 0 
    ? (totalReturns / totalBudgetSpent) * 100 
    : 0

  // Calculate total invested amount
  const totalInvestedAmount = Object.values(assets).reduce((sum, holding) => {
    return sum + (typeof holding === 'object' ? holding.totalCost : 0)
  }, 0)

  // Generate sparkline data
  const getSparklineData = (changePercent) => {
    const points = 12
    const data = []
    for (let i = 0; i < points; i++) {
      const value = 50 + Math.sin(i / 3) * changePercent * 2 + Math.random() * 5
      data.push({ x: i, y: Math.max(0, value) })
    }
    return data
  }

  return (
    <div className="space-y-6">
      {/* Debug Info */}
      <div>
        <button
          onClick={() => setShowDebug(!showDebug)}
          className="text-xs text-gray-400 hover:text-gray-300 underline"
        >
          {showDebug ? 'Hide' : 'Show'} API Status
        </button>
        {showDebug && apiStatus && (
          <div className={`mt-2 p-3 rounded text-xs font-mono ${
            apiStatus.status === 'success'
              ? 'bg-green-900/30 text-green-300 border border-green-700'
              : apiStatus.status === 'invalid'
              ? 'bg-yellow-900/30 text-yellow-300 border border-yellow-700'
              : 'bg-red-900/30 text-red-300 border border-red-700'
          }`}>
            <p><strong>API Status:</strong> {apiStatus.status === 'success' ? '✅ Working' : '❌ ' + apiStatus.status}</p>
            {apiStatus.price && <p><strong>AAPL Price:</strong> ${apiStatus.price}</p>}
            {apiStatus.error && <p><strong>Error:</strong> {apiStatus.error}</p>}
            <p className="mt-2 text-gray-400">Using: {import.meta.env.VITE_FINNHUB_API_KEY ? '✅ Real API Key' : '⚠️ Demo Key (mock data)'}</p>
            <p className="text-gray-400">Check browser console for more details</p>
          </div>
        )}
      </div>
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Holdings ({Object.keys(assets).length})</h2>
          <button 
            onClick={() => {
              localStorage.removeItem('assets')
              localStorage.setItem('budget', '1000000')
              onBudgetChange(1000000)
              window.location.reload()
            }}
            className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded"
          >
            Reset Portfolio
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Current Value</p>
          <p className="text-2xl font-bold text-white">₹{currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-gray-500 mt-1">Holdings</p>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Invested</p>
          <p className="text-2xl font-bold text-white">₹{totalInvestedAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-gray-500 mt-1">Total spent</p>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Available</p>
          <p className="text-2xl font-bold text-green-400">₹{budget.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-gray-500 mt-1">Cash</p>
        </div>
      </div>

      {/* Returns */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-2">1D Returns</p>
          <div className="flex items-center gap-2">
            <span className={`text-lg font-bold ${oneDayReturns >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {oneDayReturns >= 0 ? '+' : ''}₹{Math.abs(oneDayReturns).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className={`text-sm ${oneDayReturnPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ({oneDayReturnPercent >= 0 ? '+' : ''}{oneDayReturnPercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-2">Total Returns</p>
          <div className="flex items-center gap-2">
            <span className={`text-lg font-bold ${totalReturns >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalReturns >= 0 ? '+' : ''}₹{Math.abs(totalReturns).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className={`text-sm ${totalReturnPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ({totalReturnPercent >= 0 ? '+' : ''}{totalReturnPercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      {Object.keys(assets).length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No holdings yet. Start buying stocks!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-600">
                <th className="text-left py-3 px-2 text-gray-400 font-semibold">Company</th>
                <th className="text-right py-3 px-2 text-gray-400 font-semibold">Market Price</th>
                <th className="text-right py-3 px-2 text-gray-400 font-semibold">Qty</th>
                <th className="text-right py-3 px-2 text-gray-400 font-semibold">Invested</th>
                <th className="text-right py-3 px-2 text-gray-400 font-semibold">1D Return</th>
                <th className="text-center py-3 px-2 text-gray-400 font-semibold">Chart</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(assets).map(([symbol, holding]) => {
                const stockData = prices[symbol]
                if (!stockData) return null
                
                const qty = typeof holding === 'object' ? holding.qty : holding
                const totalCostOfHolding = typeof holding === 'object' ? holding.totalCost : 0
                const avgBuyPrice = qty > 0 ? totalCostOfHolding / qty : 0
                const currentPrice = stockData.price
                const currentValue = currentPrice * qty
                const gainLoss = currentValue - totalCostOfHolding
                const gainLossPercent = totalCostOfHolding > 0 ? (gainLoss / totalCostOfHolding) * 100 : 0
                const dayReturn = stockData.change * qty
                const dayReturnPercent = (stockData.change / currentPrice) * 100

                return (
                  <tr key={symbol} className="border-b border-slate-700 hover:bg-slate-700/50">
                    <td className="py-3 px-2">
                      <div>
                        <p className="font-semibold text-white">{symbol}</p>
                        <p className="text-xs text-gray-400">{stockData.name}</p>
                      </div>
                    </td>
                    <td className="text-right py-3 px-2">
                      <p className="font-semibold text-white">₹{currentPrice.toFixed(2)}</p>
                      <p className={`text-xs ${stockData.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {stockData.change >= 0 ? '+' : ''}₹{stockData.change.toFixed(2)} ({stockData.changePercent.toFixed(2)}%)
                      </p>
                    </td>
                    <td className="text-right py-3 px-2 text-white font-medium">{qty}</td>
                    <td className="text-right py-3 px-2 text-white font-semibold">
                      ₹{totalCostOfHolding.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="text-right py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <span className={`font-semibold ${gainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {gainLoss >= 0 ? '+' : ''}₹{Math.abs(gainLoss).toFixed(0)}
                        </span>
                        {gainLoss >= 0 ? (
                          <BiTrendingUp className="text-green-400" size={16} />
                        ) : (
                          <BiTrendingDown className="text-red-400" size={16} />
                        )}
                      </div>
                      <p className={`text-xs ${gainLossPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        ({gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%)
                      </p>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <div className="flex justify-center" style={{ width: '60px', height: '30px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={getSparklineData(stockData.changePercent)}>
                            <Line 
                              type="monotone" 
                              dataKey="y" 
                              stroke={stockData.change >= 0 ? '#34d399' : '#f87171'} 
                              strokeWidth={1.5} 
                              dot={false}
                              isAnimationActive={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
