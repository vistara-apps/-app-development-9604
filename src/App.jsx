import React, { useState } from 'react'
import Header from './components/Header'
import TradingForm from './components/TradingForm'
import RiskAnalysis from './components/RiskAnalysis'
import PositionCalculator from './components/PositionCalculator'
import MLPredictions from './components/MLPredictions'
import TradingChart from './components/TradingChart'

function App() {
  const [tradingData, setTradingData] = useState({
    symbol: 'BTC/USDT',
    accountBalance: 10000,
    riskPercentage: 2,
    entryPrice: 45000,
    stopLoss: 43000,
    takeProfit: 48000,
    leverage: 10,
    timeframe: '1h'
  })

  const [calculations, setCalculations] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-1 space-y-6">
            <TradingForm 
              data={tradingData} 
              onChange={setTradingData}
              onCalculate={setCalculations}
            />
            <MLPredictions symbol={tradingData.symbol} />
          </div>
          
          {/* Middle Column - Charts */}
          <div className="lg:col-span-1">
            <TradingChart 
              symbol={tradingData.symbol}
              entryPrice={tradingData.entryPrice}
              stopLoss={tradingData.stopLoss}
              takeProfit={tradingData.takeProfit}
            />
          </div>
          
          {/* Right Column - Analysis */}
          <div className="lg:col-span-1 space-y-6">
            <PositionCalculator 
              data={tradingData}
              calculations={calculations}
            />
            <RiskAnalysis 
              data={tradingData}
              calculations={calculations}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App