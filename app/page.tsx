'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WalletConnect from '@/components/WalletConnect'
import RoomSelector from '@/components/RoomSelector'
import LiveRoom from '@/components/LiveRoom'
import ResultScreen from '@/components/ResultScreen'
import Leaderboard from '@/components/Leaderboard'

type AppState = 'wallet' | 'room-select' | 'live-room' | 'result' | 'leaderboard'

export default function Home() {
  const [currentState, setCurrentState] = useState<AppState>('wallet')
  const [walletConnected, setWalletConnected] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<{token0: string, token1: string} | null>(null)
  const [screamResult, setScreamResult] = useState<{
    decibels: number
    rank: number
    totalUsers: number
    gasFee: number
    isWinner: boolean
  } | null>(null)

  const handleWalletConnect = () => {
    setWalletConnected(true)
    setCurrentState('room-select')
  }

  const handleRoomSelect = (token0: string, token1: string) => {
    setSelectedRoom({ token0, token1 })
    setCurrentState('live-room')
  }

  const handleScreamComplete = (result: typeof screamResult) => {
    setScreamResult(result)
    setCurrentState('result')
  }

  const handleViewLeaderboard = () => {
    setCurrentState('leaderboard')
  }

  const handleBackToRooms = () => {
    setCurrentState('room-select')
  }

  const handleNewScream = () => {
    setScreamResult(null)
    setCurrentState('live-room')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
      <AnimatePresence mode="wait">
        {currentState === 'wallet' && (
          <motion.div
            key="wallet"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <WalletConnect onConnect={handleWalletConnect} />
          </motion.div>
        )}

        {currentState === 'room-select' && (
          <motion.div
            key="room-select"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <RoomSelector onRoomSelect={handleRoomSelect} />
          </motion.div>
        )}

        {currentState === 'live-room' && selectedRoom && (
          <motion.div
            key="live-room"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <LiveRoom 
              token0={selectedRoom.token0}
              token1={selectedRoom.token1}
              onScreamComplete={handleScreamComplete}
              onBack={handleBackToRooms}
            />
          </motion.div>
        )}

        {currentState === 'result' && screamResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <ResultScreen 
              result={screamResult}
              onViewLeaderboard={handleViewLeaderboard}
              onNewScream={handleNewScream}
            />
          </motion.div>
        )}

        {currentState === 'leaderboard' && (
          <motion.div
            key="leaderboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Leaderboard onBack={handleBackToRooms} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
