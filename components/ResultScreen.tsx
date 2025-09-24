'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'

interface ResultScreenProps {
  result: {
    decibels: number
    rank: number
    totalUsers: number
    gasFee: number
    isWinner: boolean
  }
  onViewLeaderboard: () => void
  onNewScream: () => void
}

export default function ResultScreen({ result, onViewLeaderboard, onNewScream }: ResultScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (result.isWinner) {
      setShowConfetti(true)
      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b']
      })
    }
  }, [result.isWinner])

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { text: '🥇 SCREAM GOD', color: 'text-yellow-400' }
    if (rank === 2) return { text: '🥈 LUNG EMPEROR', color: 'text-gray-300' }
    if (rank === 3) return { text: '🥉 VOICE CHAMPION', color: 'text-orange-400' }
    if (rank <= 5) return { text: '🔥 SCREAM WARRIOR', color: 'text-red-400' }
    if (rank <= 8) return { text: '💪 LOUD SPEAKER', color: 'text-blue-400' }
    return { text: '😶 WHISPERER', color: 'text-gray-400' }
  }

  const getGasMessage = (gasFee: number, isWinner: boolean) => {
    if (gasFee === 0) {
      return {
        title: "You paid $0 gas! 🎉",
        subtitle: "Your scream was legendary!",
        color: "text-green-400"
      }
    } else if (gasFee <= 20) {
      return {
        title: `You paid $${gasFee} gas 💸`,
        subtitle: "Not bad, but you can do better!",
        color: "text-yellow-400"
      }
    } else {
      return {
        title: `You paid $${gasFee} gas 💀`,
        subtitle: "You funded the loud ones",
        color: "text-red-400"
      }
    }
  }

  const badge = getRankBadge(result.rank)
  const gasMessage = getGasMessage(result.gasFee, result.isWinner)

  return (
    <div className="min-h-screen p-6">
      {/* Confetti overlay */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="confetti-particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                background: ['#f59e0b', '#ef4444', '#10b981', '#8b5cf6'][Math.floor(Math.random() * 4)]
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">
          Scream Complete!
        </h1>
        <p className="text-white/70 text-sm">
          Here's how you performed
        </p>
      </motion.div>

      {/* Main Result Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="glass rounded-3xl p-8 mb-6 text-center"
      >
        {/* Decibel Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="text-6xl font-black gradient-text mb-2">
            {result.decibels} dB
          </div>
          <div className="text-white/70 text-sm">
            Your Peak Volume
          </div>
        </motion.div>

        {/* Rank Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-6"
        >
          <div className={`text-xl font-bold ${badge.color} mb-2`}>
            {badge.text}
          </div>
          <div className="text-white/70 text-sm">
            Rank #{result.rank} of {result.totalUsers}
          </div>
        </motion.div>

        {/* Gas Fee Result */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-6"
        >
          <div className={`text-2xl font-bold ${gasMessage.color} mb-2`}>
            {gasMessage.title}
          </div>
          <div className="text-white/70 text-sm">
            {gasMessage.subtitle}
          </div>
        </motion.div>

        {/* Performance Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mb-6"
        >
          <div className="w-full bg-white/20 rounded-full h-4 mb-2">
            <motion.div
              className="h-4 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((result.totalUsers - result.rank + 1) / result.totalUsers) * 100}%` }}
              transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-xs text-white/60">
            <span>Quietest</span>
            <span>Loudest</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="space-y-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewLeaderboard}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 touch-feedback"
        >
          <div className="flex items-center justify-center">
            <span className="mr-2">🏆</span>
            View Leaderboard
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewScream}
          className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 touch-feedback"
        >
          <div className="flex items-center justify-center">
            <span className="mr-2">🎤</span>
            Scream Again
          </div>
        </motion.button>
      </motion.div>

      {/* Fun Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="glass rounded-2xl p-4 mt-6"
      >
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-white">
              {result.decibels > 100 ? '🔥' : result.decibels > 90 ? '💪' : '😤'}
            </div>
            <div className="text-xs text-white/60">
              {result.decibels > 100 ? 'Ear Destroyer' : result.decibels > 90 ? 'Loud & Proud' : 'Getting There'}
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-white">
              {result.rank <= 3 ? '🎉' : result.rank <= 5 ? '👍' : '😅'}
            </div>
            <div className="text-xs text-white/60">
              {result.rank <= 3 ? 'Winner' : result.rank <= 5 ? 'Good Job' : 'Try Harder'}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
