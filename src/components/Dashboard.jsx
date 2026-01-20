import React, { useState, useEffect } from 'react'
import Portfolio from './Portfolio'
import StockList from './StockList'
import BuySellForm from './BuySellForm'

const INITIAL_BUDGET = 1000000 // ₹10 lakh

export default function Dashboard() {
  const [assets, setAssets] = useState({})
  const [budget, setBudget] = useState(INITIAL_BUDGET)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const stored = localStorage.getItem('assets')
    const storedBudget = localStorage.getItem('budget')
    
    if (stored) setAssets(JSON.parse(stored))
    if (storedBudget) setBudget(parseFloat(storedBudget))
    else localStorage.setItem('budget', INITIAL_BUDGET.toString())
  }, [])

  const handleTransaction = () => {
    const stored = localStorage.getItem('assets')
    const storedBudget = localStorage.getItem('budget')
    
    if (stored) setAssets(JSON.parse(stored))
    if (storedBudget) setBudget(parseFloat(storedBudget))
    
    setRefreshKey(k => k + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Stock Dashboard</h1>
        <p className="text-gray-400 mb-8">Budget: ₹{INITIAL_BUDGET.toLocaleString('en-IN')}</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Portfolio (3 cols) */}
          <div className="lg:col-span-3 bg-slate-800 rounded-xl shadow-lg p-6">
            <Portfolio key={refreshKey} assets={assets} budget={budget} onBudgetChange={(b) => {
              setBudget(b)
              localStorage.setItem('budget', b.toString())
            }} />
          </div>

          {/* Right: Buy/Sell + Top Stocks (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Buy/Sell</h2>
              <BuySellForm onTransaction={handleTransaction} budget={budget} onBudgetChange={(b) => {
                setBudget(b)
                localStorage.setItem('budget', b.toString())
              }} />
            </div>

            <div className="bg-slate-800 rounded-xl shadow-lg p-6">
              <StockList />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
