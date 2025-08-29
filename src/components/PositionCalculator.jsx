import React from 'react'
import { DollarSign, TrendingUp, TrendingDown, Target } from 'lucide-react'

function PositionCalculator({ data, calculations }) {
  if (!calculations) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Position Calculator</h2>
        <p className="text-gray-500 text-center py-8">
          Enter trading parameters and click calculate to see position details
        </p>
      </div>
    )
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatNumber = (value, decimals = 2) => {
    return value.toFixed(decimals)
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-6">Position Calculator</h2>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Position Size</span>
          </div>
          <span className="text-lg font-bold text-blue-900">
            {formatCurrency(calculations.positionSize)}
          </span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Margin Required</span>
          </div>
          <span className="text-lg font-bold text-purple-900">
            {formatCurrency(calculations.margin)}
          </span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">Potential Profit</span>
          </div>
          <span className="text-lg font-bold text-green-900">
            {formatCurrency(calculations.potentialProfit)}
          </span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <TrendingDown className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-900">Potential Loss</span>
          </div>
          <span className="text-lg font-bold text-red-900">
            {formatCurrency(calculations.potentialLoss)}
          </span>
        </div>
        
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Risk/Reward Ratio</span>
            <span className={`font-bold ${calculations.riskRewardRatio >= 2 ? 'text-green-600' : calculations.riskRewardRatio >= 1.5 ? 'text-yellow-600' : 'text-red-600'}`}>
              1:{formatNumber(calculations.riskRewardRatio)}
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Stop Loss Distance</span>
            <span className="font-medium">
              {formatCurrency(calculations.stopLossDistance)}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Take Profit Distance</span>
            <span className="font-medium">
              {formatCurrency(calculations.takeProfitDistance)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PositionCalculator