'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface RoomSelectorProps {
  onRoomSelect: (token0: string, token1: string) => void
}

const popularTokens = [
  { symbol: 'ETH', name: 'Ethereum', icon: '🔷' },
  { symbol: 'MONAD', name: 'Monad', icon: '🟣' },
  { symbol: 'BTC', name: 'Bitcoin', icon: '🟠' },
  { symbol: 'SOL', name: 'Solana', icon: '🟡' },
  { symbol: 'USDC', name: 'USD Coin', icon: '🔵' },
  { symbol: 'USDT', name: 'Tether', icon: '🟢' },
]

const activeRooms = [
  { token0: 'ETH', token1: 'MONAD', users: 12, volume: '$2.4M' },
  { token0: 'BTC', token1: 'ETH', users: 8, volume: '$1.8M' },
  { token0: 'SOL', token1: 'USDC', users: 15, volume: '$3.1M' },
  { token0: 'MONAD', token1: 'USDT', users: 6, volume: '$890K' },
]

export default function RoomSelector({ onRoomSelect }: RoomSelectorProps) {
  const [selectedToken0, setSelectedToken0] = useState<string>('')
  const [selectedToken1, setSelectedToken1] = useState<string>('')
  const [isCreating, setIsCreating] = useState(false)

  const handleJoinRoom = (token0: string, token1: string) => {
    onRoomSelect(token0, token1)
  }

  const handleCreateRoom = () => {
    if (selectedToken0 && selectedToken1 && selectedToken0 !== selectedToken1) {
      setIsCreating(true)
      setTimeout(() => {
        setIsCreating(false)
        onRoomSelect(selectedToken0, selectedToken1)
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">
          Choose Your Battle
        </h1>
        <p className="text-white/70 text-sm">
          Pick your tokens and scream your way to zero gas fees
        </p>
      </motion.div>

      {/* Active Rooms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <h2 className="text-lg font-semibold mb-4 text-white/90">
          🔥 Live Rooms
        </h2>
        <div className="space-y-3">
          {activeRooms.map((room, index) => (
            <motion.div
              key={`${room.token0}-${room.token1}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleJoinRoom(room.token0, room.token1)}
              className="glass rounded-2xl p-4 cursor-pointer touch-feedback"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">
                      {popularTokens.find(t => t.symbol === room.token0)?.icon}
                    </span>
                    <span className="font-semibold">{room.token0}</span>
                    <span className="text-white/50">→</span>
                    <span className="text-lg">
                      {popularTokens.find(t => t.symbol === room.token1)?.icon}
                    </span>
                    <span className="font-semibold">{room.token1}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{room.users} screamers</div>
                  <div className="text-xs text-white/60">{room.volume}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Create New Room */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold mb-4 text-white/90">
          🎯 Create New Room
        </h2>
        
        <div className="space-y-4">
          {/* Token 0 Selection */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white/80">
              From Token
            </label>
            <div className="grid grid-cols-3 gap-2">
              {popularTokens.map((token) => (
                <motion.button
                  key={token.symbol}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedToken0(token.symbol)}
                  className={`p-3 rounded-xl text-center transition-all ${
                    selectedToken0 === token.symbol
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  <div className="text-lg mb-1">{token.icon}</div>
                  <div className="text-xs font-medium">{token.symbol}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Token 1 Selection */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white/80">
              To Token
            </label>
            <div className="grid grid-cols-3 gap-2">
              {popularTokens.map((token) => (
                <motion.button
                  key={token.symbol}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedToken1(token.symbol)}
                  className={`p-3 rounded-xl text-center transition-all ${
                    selectedToken1 === token.symbol
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  <div className="text-lg mb-1">{token.icon}</div>
                  <div className="text-xs font-medium">{token.symbol}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Create Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCreateRoom}
            disabled={!selectedToken0 || !selectedToken1 || selectedToken0 === selectedToken1 || isCreating}
            className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 touch-feedback"
          >
            {isCreating ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                Creating Room...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">🚀</span>
                Create & Join Room
              </div>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
