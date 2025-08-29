import React from 'react'
import { Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

function RiskAnalysis({ data, calculations }) {
  if (!calculations) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Risk Analysis</h2>
        <p className="text-gray-500 text-center py-8">
          Calculate position to see risk analysis
        </p>
      </div>
    )
  }

  const liquidationPrice = data.entryPrice - (data.entryPrice / data.leverage)
  const marginRatio = (calculations.margin / data.accountBalance) * 100
  const riskScore = calculateRiskScore(data, calculations, liquidationPrice, marginRatio)

  function calculateRiskScore(data, calculations, liquidationPrice, marginRatio) {
    let score = 0
    
    // Risk percentage scoring (lower is better)
    if (data.riskPercentage <= 1) score += 25
    else if (data.riskPercentage <= 2) score += 20
    else if (data.riskPercentage <= 3) score += 15
    else if (data.riskPercentage <= 5) score += 10
    else score += 5
    
    // Leverage scoring (lower is better)
    if (data.leverage <= 5) score += 25
    else if (data.leverage <= 10) score += 20
    else if (data.leverage <= 20) score += 15
    else if (data.leverage <= 50) score += 10
    else score += 5
    
    // Risk/Reward ratio scoring
    if (calculations.riskRewardRatio >= 3) score += 25
    else if (calculations.riskRewardRatio >= 2) score += 20
    else if (calculations.riskRewardRatio >= 1.5) score += 15
    else if (calculations.riskRewardRatio >= 1) score += 10
    else score += 5
    
    // Margin usage scoring
    if (marginRatio <= 10) score += 25
    else if (marginRatio <= 20) score += 20
    else if (marginRatio <= 30) score += 15
    else if (marginRatio <= 50) score += 10
    else score += 5
    
    return score
  }

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low', color: 'green', icon: CheckCircle }
    if (score >= 60) return { level: 'Medium', color: 'yellow', icon: AlertTriangle }
    return { level: 'High', color: 'red', icon: XCircle }
  }

  const risk = getRiskLevel(riskScore)
  const RiskIcon = risk.icon

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Shield className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold">Risk Analysis</h2>
      </div>
      
      <div className="space-y-4">
        {/* Risk Score */}
        <div className={`p-4 rounded-lg bg-${risk.color}-50 border border-${risk.color}-200`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <RiskIcon className={`w-5 h-5 text-${risk.color}-600`} />
              <span className={`font-semibold text-${risk.color}-900`}>
                {risk.level} Risk
              </span>
            </div>
            <span className={`text-2xl font-bold text-${risk.color}-900`}>
              {riskScore}/100
            </span>
          </div>
          <div className={`w-full bg-${risk.color}-200 rounded-full h-2`}>
            <div 
              className={`bg-${risk.color}-600 h-2 rounded-full transition-all duration-300`}
              style={{ width: `${riskScore}%` }}
            />
          </div>
        </div>
        
        {/* Risk Metrics */}
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Liquidation Price</span>
            <span className="font-medium text-red-600">
              {formatCurrency(liquidationPrice)}
            </span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Margin Usage</span>
            <span className={`font-medium ${marginRatio > 50 ? 'text-red-600' : marginRatio > 25 ? 'text-yellow-600' : 'text-green-600'}`}>
              {marginRatio.toFixed(1)}%
            </span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Distance to Liquidation</span>
            <span className="font-medium">
              {((data.entryPrice - liquidationPrice) / data.entryPrice * 100).toFixed(2)}%
            </span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Leverage Risk</span>
            <span className={`font-medium ${data.leverage > 20 ? 'text-red-600' : data.leverage > 10 ? 'text-yellow-600' : 'text-green-600'}`}>
              {data.leverage}x
            </span>
          </div>
          
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-gray-600">Portfolio Risk</span>
            <span className={`font-medium ${data.riskPercentage > 3 ? 'text-red-600' : data.riskPercentage > 2 ? 'text-yellow-600' : 'text-green-600'}`}>
              {data.riskPercentage}%
            </span>
          </div>
        </div>
        
        {/* Risk Recommendations */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Recommendations</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            {data.riskPercentage > 3 && (
              <li>• Consider reducing risk percentage below 3%</li>
            )}
            {data.leverage > 20 && (
              <li>• High leverage increases liquidation risk</li>
            )}
            {calculations.riskRewardRatio < 1.5 && (
              <li>• Improve risk/reward ratio to at least 1.5:1</li>
            )}
            {marginRatio > 50 && (
              <li>• Consider reducing position size to lower margin usage</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default RiskAnalysis