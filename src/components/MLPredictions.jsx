import React, { useState, useEffect } from 'react'
import { Brain, TrendingUp, TrendingDown, BarChart } from 'lucide-react'

function MLPredictions({ symbol }) {
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(false)

  // Simulate ML predictions
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      const mockPredictions = generateMockPredictions(symbol)
      setPredictions(mockPredictions)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [symbol])

  function generateMockPredictions(symbol) {
    const basePrice = symbol === 'BTC/USDT' ? 45000 : 
                     symbol === 'ETH/USDT' ? 2800 :
                     symbol === 'SOL/USDT' ? 85 : 0.65

    const volatility = Math.random() * 0.1 + 0.05 // 5-15% volatility
    
    return {
      shortTerm: {
        direction: Math.random() > 0.5 ? 'bullish' : 'bearish',
        confidence: Math.random() * 0.3 + 0.6, // 60-90%
        priceTarget: basePrice * (1 + (Math.random() - 0.5) * volatility),
        timeframe: '1-4 hours'
      },
      mediumTerm: {
        direction: Math.random() > 0.4 ? 'bullish' : 'bearish',
        confidence: Math.random() * 0.25 + 0.65, // 65-90%
        priceTarget: basePrice * (1 + (Math.random() - 0.5) * volatility * 2),
        timeframe: '1-7 days'
      },
      longTerm: {
        direction: Math.random() > 0.3 ? 'bullish' : 'bearish',
        confidence: Math.random() * 0.2 + 0.7, // 70-90%
        priceTarget: basePrice * (1 + (Math.random() - 0.5) * volatility * 3),
        timeframe: '1-4 weeks'
      },
      sentiment: {
        score: Math.random() * 2 - 1, // -1 to 1
        volume: Math.random() * 0.4 + 0.3, // 30-70%
        momentum: Math.random() * 2 - 1
      }
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(price)
  }

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Brain className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold">ML Predictions</h2>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-2 text-gray-500">Analyzing market data...</span>
        </div>
      </div>
    )
  }

  if (!predictions) return null

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold">ML Predictions</h2>
      </div>
      
      <div className="space-y-4">
        {/* Prediction Cards */}
        {Object.entries(predictions).filter(([key]) => key !== 'sentiment').map(([timeframe, pred]) => (
          <div key={timeframe} className="border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 capitalize">
                {timeframe.replace(/([A-Z])/g, ' $1')} Term
              </span>
              <span className="text-xs text-gray-500">{pred.timeframe}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {pred.direction === 'bullish' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-sm font-medium ${pred.direction === 'bullish' ? 'text-green-600' : 'text-red-600'}`}>
                  {pred.direction}
                </span>
              </div>
              
              <div className="text-right">
                <div className="text-sm font-medium">
                  {formatPrice(pred.priceTarget)}
                </div>
                <div className="text-xs text-gray-500">
                  {(pred.confidence * 100).toFixed(0)}% confidence
                </div>
              </div>
            </div>
            
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${pred.confidence > 0.8 ? 'bg-green-500' : pred.confidence > 0.7 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${pred.confidence * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
        
        {/* Market Sentiment */}
        <div className="border-t pt-4">
          <div className="flex items-center space-x-2 mb-3">
            <BarChart className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Market Sentiment</span>
          </div>
          
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-gray-900">
                {(predictions.sentiment.score * 100).toFixed(0)}
              </div>
              <div className="text-xs text-gray-500">Sentiment</div>
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">
                {(predictions.sentiment.volume * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-gray-500">Volume</div>
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">
                {(predictions.sentiment.momentum * 100).toFixed(0)}
              </div>
              <div className="text-xs text-gray-500">Momentum</div>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-gray-400 text-center mt-4">
          ⚠️ Predictions are for educational purposes only. Not financial advice.
        </div>
      </div>
    </div>
  )
}

export default MLPredictions