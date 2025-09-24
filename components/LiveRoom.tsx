'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

interface LiveRoomProps {
  token0: string
  token1: string
  onScreamComplete: (result: {
    decibels: number
    rank: number
    totalUsers: number
    gasFee: number
    isWinner: boolean
  }) => void
  onBack: () => void
}

export default function LiveRoom({ token0, token1, onScreamComplete, onBack }: LiveRoomProps) {
  const [countdown, setCountdown] = useState(3)
  const [isScreaming, setIsScreaming] = useState(false)
  const [currentDecibels, setCurrentDecibels] = useState(0)
  const [isScreamActive, setIsScreamActive] = useState(false)
  const [screamDuration, setScreamDuration] = useState(0)
  const [participants, setParticipants] = useState(12)
  const [userRank, setUserRank] = useState(0)
  const screamIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const decibelIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Countdown effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setIsScreamActive(true)
    }
  }, [countdown])

  // Simulate decibel changes during scream
  useEffect(() => {
    if (isScreaming) {
      decibelIntervalRef.current = setInterval(() => {
        setCurrentDecibels(prev => {
          const change = (Math.random() - 0.5) * 20
          const newValue = Math.max(60, Math.min(120, prev + change))
          return Math.round(newValue)
        })
      }, 100)
    } else {
      if (decibelIntervalRef.current) {
        clearInterval(decibelIntervalRef.current)
      }
    }

    return () => {
      if (decibelIntervalRef.current) {
        clearInterval(decibelIntervalRef.current)
      }
    }
  }, [isScreaming])

  // Simulate scream duration
  useEffect(() => {
    if (isScreaming) {
      screamIntervalRef.current = setInterval(() => {
        setScreamDuration(prev => prev + 0.1)
      }, 100)
    } else {
      if (screamIntervalRef.current) {
        clearInterval(screamIntervalRef.current)
      }
    }

    return () => {
      if (screamIntervalRef.current) {
        clearInterval(screamIntervalRef.current)
      }
    }
  }, [isScreaming])

  const handleScreamStart = () => {
    if (isScreamActive && !isScreaming) {
      setIsScreaming(true)
      setCurrentDecibels(75)
    }
  }

  const handleScreamEnd = () => {
    if (isScreaming) {
      setIsScreaming(false)
      
      // Simulate final result after a short delay
      setTimeout(() => {
        const finalDecibels = Math.round(currentDecibels + (Math.random() - 0.5) * 10)
        const rank = Math.floor(Math.random() * participants) + 1
        const gasFee = rank <= 3 ? 0 : Math.round((rank / participants) * 50 * 2)
        const isWinner = rank <= 3

        onScreamComplete({
          decibels: finalDecibels,
          rank,
          totalUsers: participants,
          gasFee,
          isWinner
        })
      }, 1000)
    }
  }

  const SoundwaveVisualizer = () => (
    <div className="flex items-center justify-center space-x-1 h-16">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="soundwave-bar w-1 bg-gradient-to-t from-blue-500 to-purple-500"
          animate={{
            height: isScreaming 
              ? `${Math.random() * 40 + 20}px` 
              : `${Math.random() * 10 + 5}px`
          }}
          transition={{ duration: 0.1, repeat: Infinity }}
        />
      ))}
    </div>
  )

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
        >
          ←
        </button>
        <div className="text-center">
          <div className="text-sm text-white/70">Live Room</div>
          <div className="text-lg font-bold">
            {token0} → {token1}
          </div>
        </div>
        <div className="w-8"></div>
      </motion.div>

      {/* Countdown */}
      <AnimatePresence>
        {countdown > 0 && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="text-center mb-8"
          >
            <div className="text-8xl font-black gradient-text mb-4">
              {countdown}
            </div>
            <div className="text-xl text-white/70">
              Get ready to scream...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Scream Interface */}
      <AnimatePresence>
        {isScreamActive && (
          <motion.div
            key="scream-interface"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Soundwave Visualizer */}
            <div className="mb-8">
              <SoundwaveVisualizer />
            </div>

            {/* Decibel Meter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6 mb-8"
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                {currentDecibels} dB
              </div>
              <div className="text-sm text-white/70 mb-4">
                Peak Volume
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-white/20 rounded-full h-3 mb-4">
                <motion.div
                  className="h-3 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full"
                  style={{ width: `${((currentDecibels - 60) / 60) * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              <div className="flex justify-between text-xs text-white/60">
                <span>60 dB</span>
                <span>120 dB</span>
              </div>
            </motion.div>

            {/* Scream Button */}
            <motion.button
              onMouseDown={handleScreamStart}
              onMouseUp={handleScreamEnd}
              onTouchStart={handleScreamStart}
              onTouchEnd={handleScreamEnd}
              className={`w-48 h-48 rounded-full text-2xl font-bold transition-all duration-200 ${
                isScreaming
                  ? 'bg-gradient-to-br from-red-500 to-pink-600 scream-pulse text-white'
                  : 'bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isScreaming ? (
                <div className="text-center">
                  <div className="text-4xl mb-2">🔥</div>
                  <div>SCREAMING!</div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-4xl mb-2">🎤</div>
                  <div>HOLD TO</div>
                  <div>SCREAM</div>
                </div>
              )}
            </motion.button>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-white/70 text-sm"
            >
              {isScreaming ? (
                <div className="text-center">
                  <div className="text-lg font-semibold text-red-400 mb-2">
                    Keep screaming! 🔥
                  </div>
                  <div>Duration: {screamDuration.toFixed(1)}s</div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-lg font-semibold mb-2">
                    Hold the button and scream "{token1}!"
                  </div>
                  <div>Loudest users get $0 gas fees</div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-4 mt-8"
      >
        <div className="flex justify-between items-center text-sm">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{participants}</div>
            <div className="text-white/60">Screamers</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-400">$0</div>
            <div className="text-white/60">Top 3 Gas</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-red-400">2x</div>
            <div className="text-white/60">Bottom Gas</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
