import React, { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { BarChart2 } from 'lucide-react'

function TradingChart({ symbol, entryPrice, stopLoss, takeProfit }) {
  // Generate mock price data
  const chartData = useMemo(() => {
    const data = []
    const basePrice = entryPrice || 45000
    let currentPrice = basePrice * 0.95 // Start below entry
    
    for (let i = 0; i < 50; i++) {
      const variation = (Math.random() - 0.5) * 0.02 // 2% max variation
      currentPrice = currentPrice * (1 + variation)
      
      data.push({
        time: `${i}h`,
        price: currentPrice,
        volume: Math.random() * 1000000 + 500000
      })
    }
    
    return data
  }, [entryPrice])

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm text-gray-600">{`Time: ${label}`}</p>
          <p className="text-sm font-medium">
            <span className="text-blue-600">Price: {formatPrice(payload[0].value)}</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <BarChart2 className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold">{symbol} Price Chart</h2>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              stroke="#666"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
              tickLine={false}
              tickFormatter={formatPrice}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Price Line */}
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6' }}
            />
            
            {/* Reference Lines */}
            {entryPrice && (
              <ReferenceLine 
                y={entryPrice} 
                stroke="#8b5cf6" 
                strokeDasharray="5 5"
                label={{ value: "Entry", position: "topRight", fill: "#8b5cf6" }}
              />
            )}
            
            {stopLoss && (
              <ReferenceLine 
                y={stopLoss} 
                stroke="#ef4444" 
                strokeDasharray="5 5"
                label={{ value: "Stop Loss", position: "topRight", fill: "#ef4444" }}
              />
            )}
            
            {takeProfit && (
              <ReferenceLine 
                y={takeProfit} 
                stroke="#22c55e" 
                strokeDasharray="5 5"
                label={{ value: "Take Profit", position: "topRight", fill: "#22c55e" }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Chart Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4 text-xs">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-0.5 bg-blue-500"></div>
          <span className="text-gray-600">Price</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-0.5 bg-purple-500 border-dashed border-t-2"></div>
          <span className="text-gray-600">Entry</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-0.5 bg-red-500 border-dashed border-t-2"></div>
          <span className="text-gray-600">Stop Loss</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-0.5 bg-green-500 border-dashed border-t-2"></div>
          <span className="text-gray-600">Take Profit</span>
        </div>
      </div>
    </div>
  )
}

export default TradingChart