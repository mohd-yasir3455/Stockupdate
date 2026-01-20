import React, { useState, useEffect } from 'react'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { fetchStockPrice } from '../utils/stockApi'

const US_STOCKS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA']
const INDIAN_STOCKS = ['RELIANCE', 'INFY', 'TCS', 'WIPRO', 'HDFC', 'ICICIBANK', 'SBIN', 'MARUTI']

export default function BuySellForm({ onTransaction, budget, onBudgetChange }) {
  const [symbol, setSymbol] = useState('INFY')
  const [quantity, setQuantity] = useState(1)
  const [action, setAction] = useState('buy')
  const [stockType, setStockType] = useState('india')
  const [message, setMessage] = useState('')
  const [stockPrice, setStockPrice] = useState(0)
  const [loading, setLoading] = useState(false)

  // Fetch stock price when symbol changes
  useEffect(() => {
    const fetchPrice = async () => {
      setLoading(true)
      const stock = await fetchStockPrice(symbol)
      setStockPrice(stock.price)
      setLoading(false)
    }
    fetchPrice()
  }, [symbol])

  const totalCost = stockPrice * quantity
  const canAfford = action === 'buy' ? totalCost <= budget : true

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!symbol.trim() || quantity < 1) {
      setMessage('❌ Invalid input')
      setTimeout(() => setMessage(''), 3000)
      return
    }

    const assets = JSON.parse(localStorage.getItem('assets') || '{}')
    const currentBudget = parseFloat(localStorage.getItem('budget') || budget)
    const currentHolding = assets[symbol] || { qty: 0, totalCost: 0 }

    if (action === 'buy') {
      // Check budget
      if (totalCost > currentBudget) {
        setMessage(`❌ Insufficient funds. Need ₹${totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}, have ₹${currentBudget.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`)
        setTimeout(() => setMessage(''), 3000)
        return
      }

      // Update holding with new quantity and accumulate total cost
      const newQty = currentHolding.qty + parseInt(quantity)
      const newTotalCost = currentHolding.totalCost + totalCost
      assets[symbol] = { qty: newQty, totalCost: newTotalCost }
      
      const newBudget = currentBudget - totalCost
      localStorage.setItem('budget', newBudget.toString())
      localStorage.setItem('assets', JSON.stringify(assets))
      onBudgetChange(newBudget)
      
      setMessage(`✓ Bought ${quantity} shares of ${symbol} for ₹${totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`)
    } else {
      if (currentHolding.qty < quantity) {
        setMessage(`❌ Not enough shares. You have ${currentHolding.qty}, need ${quantity}`)
        setTimeout(() => setMessage(''), 3000)
        return
      }

      // Calculate proportional cost for sold shares
      const costPerShare = currentHolding.totalCost / currentHolding.qty
      const costOfSoldShares = costPerShare * parseInt(quantity)
      
      const newQty = currentHolding.qty - parseInt(quantity)
      const newTotalCost = currentHolding.totalCost - costOfSoldShares
      
      if (newQty === 0) {
        delete assets[symbol]
      } else {
        assets[symbol] = { qty: newQty, totalCost: newTotalCost }
      }
      
      const newBudget = currentBudget + totalCost
      localStorage.setItem('budget', newBudget.toString())
      localStorage.setItem('assets', JSON.stringify(assets))
      onBudgetChange(newBudget)
      
      setMessage(`✓ Sold ${quantity} shares of ${symbol} for ₹${totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`)
    }

    onTransaction?.()
    setQuantity(1)
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Stock Type Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            setStockType('india')
            setSymbol('INFY')
          }}
          className={`px-4 py-2 rounded font-semibold transition ${
            stockType === 'india'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
          }`}
        >
          🇮🇳 Indian
        </button>
        <button
          type="button"
          onClick={() => {
            setStockType('us')
            setSymbol('AAPL')
          }}
          className={`px-4 py-2 rounded font-semibold transition ${
            stockType === 'us'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
          }`}
        >
          🇺🇸 US
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Stock Symbol</label>
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          placeholder={stockType === 'india' ? 'e.g., INFY, TCS' : 'e.g., AAPL, GOOGL'}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />
        <div className="flex gap-2 mt-2 flex-wrap">
          {(stockType === 'india' ? INDIAN_STOCKS : US_STOCKS).map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setSymbol(s)}
              className={`px-3 py-1 text-sm rounded transition ${
                symbol === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Price Info */}
      <div className="bg-slate-700 rounded p-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Current Price:</span>
          <span className="font-semibold text-white">₹{stockPrice.toFixed(2)}</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Quantity</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Total Cost */}
      <div className="bg-slate-700 rounded p-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Total Cost:</span>
          <span className={`font-semibold ${canAfford ? 'text-green-400' : 'text-red-400'}`}>
            ₹{totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Available:</span>
          <span className="text-white">₹{budget.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
        </div>
        {action === 'buy' && !canAfford && (
          <p className="text-xs text-red-400 mt-2">⚠️ Insufficient funds</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="submit"
          onClick={() => setAction('buy')}
          disabled={loading || (action === 'buy' && !canAfford)}
          className={`flex items-center justify-center gap-2 ${
            loading || (action === 'buy' && !canAfford)
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700'
          } text-white font-semibold py-3 rounded transition`}
        >
          <FaPlus size={18} />
          Buy
        </button>
        <button
          type="submit"
          onClick={() => setAction('sell')}
          disabled={loading}
          className={`flex items-center justify-center gap-2 ${
            loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
          } text-white font-semibold py-3 rounded transition`}
        >
          <FaMinus size={18} />
          Sell
        </button>
      </div>

      {message && (
        <div className={`p-3 rounded text-sm font-medium ${
          message.includes('✓')
            ? 'bg-green-900/30 text-green-300 border border-green-700'
            : 'bg-red-900/30 text-red-300 border border-red-700'
        }`}>
          {message}
        </div>
      )}
    </form>
  )
}
