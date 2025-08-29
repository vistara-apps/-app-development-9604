import React from 'react'
import { Settings, Calculator } from 'lucide-react'

function TradingForm({ data, onChange, onCalculate }) {
  const handleInputChange = (field, value) => {
    const newData = { ...data, [field]: value }
    onChange(newData)
  }

  const calculatePosition = () => {
    const riskAmount = (data.accountBalance * data.riskPercentage) / 100
    const stopLossDistance = Math.abs(data.entryPrice - data.stopLoss)
    const positionSize = riskAmount / stopLossDistance
    const leveragedPosition = positionSize * data.leverage
    const margin = leveragedPosition / data.leverage
    
    const takeProfitDistance = Math.abs(data.takeProfit - data.entryPrice)
    const potentialProfit = (takeProfitDistance / data.entryPrice) * leveragedPosition
    const potentialLoss = riskAmount
    
    const riskRewardRatio = potentialProfit / potentialLoss
    
    onCalculate({
      positionSize: leveragedPosition,
      margin,
      riskAmount,
      potentialProfit,
      potentialLoss,
      riskRewardRatio,
      stopLossDistance,
      takeProfitDistance
    })
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Settings className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold">Trading Parameters</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Trading Pair
          </label>
          <select 
            className="input"
            value={data.symbol}
            onChange={(e) => handleInputChange('symbol', e.target.value)}
          >
            <option value="BTC/USDT">BTC/USDT</option>
            <option value="ETH/USDT">ETH/USDT</option>
            <option value="SOL/USDT">SOL/USDT</option>
            <option value="ADA/USDT">ADA/USDT</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Balance ($)
          </label>
          <input
            type="number"
            className="input"
            value={data.accountBalance}
            onChange={(e) => handleInputChange('accountBalance', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Risk Percentage (%)
          </label>
          <input
            type="number"
            step="0.1"
            className="input"
            value={data.riskPercentage}
            onChange={(e) => handleInputChange('riskPercentage', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Entry Price ($)
          </label>
          <input
            type="number"
            step="0.01"
            className="input"
            value={data.entryPrice}
            onChange={(e) => handleInputChange('entryPrice', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Stop Loss ($)
          </label>
          <input
            type="number"
            step="0.01"
            className="input"
            value={data.stopLoss}
            onChange={(e) => handleInputChange('stopLoss', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Take Profit ($)
          </label>
          <input
            type="number"
            step="0.01"
            className="input"
            value={data.takeProfit}
            onChange={(e) => handleInputChange('takeProfit', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Leverage (x)
          </label>
          <select 
            className="input"
            value={data.leverage}
            onChange={(e) => handleInputChange('leverage', parseInt(e.target.value))}
          >
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={5}>5x</option>
            <option value={10}>10x</option>
            <option value={20}>20x</option>
            <option value={50}>50x</option>
            <option value={100}>100x</option>
          </select>
        </div>
        
        <button 
          onClick={calculatePosition}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          <Calculator className="w-4 h-4" />
          <span>Calculate Position</span>
        </button>
      </div>
    </div>
  )
}

export default TradingForm