'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LeaderboardProps {
  onBack: () => void
}

interface LeaderboardEntry {
  id: string
  username: string
  decibels: number
  rank: number
  gasFee: number
  isCurrentUser: boolean
  badge: string
  avatar: string
}

export default function Leaderboard({ onBack }: LeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [selectedTab, setSelectedTab] = useState<'all-time' | 'today' | 'this-room'>('this-room')

  useEffect(() => {
    // Generate mock leaderboard data
    const mockData: LeaderboardEntry[] = [
      {
        id: '1',
        username: 'ScreamGod2024',
        decibels: 118,
        rank: 1,
        gasFee: 0,
        isCurrentUser: false,
        badge: '🥇',
        avatar: '👑'
      },
      {
        id: '2',
        username: 'LungEmperor',
        decibels: 115,
        rank: 2,
        gasFee: 0,
        isCurrentUser: false,
        badge: '🥈',
        avatar: '🔥'
      },
      {
        id: '3',
        username: 'VoiceChampion',
        decibels: 112,
        rank: 3,
        gasFee: 0,
        isCurrentUser: false,
        badge: '🥉',
        avatar: '💪'
      },
      {
        id: '4',
        username: 'You',
        decibels: 98,
        rank: 4,
        gasFee: 15,
        isCurrentUser: true,
        badge: '🔥',
        avatar: '🎤'
      },
      {
        id: '5',
        username: 'CryptoScreamer',
        decibels: 95,
        rank: 5,
        gasFee: 20,
        isCurrentUser: false,
        badge: '💪',
        avatar: '🚀'
      },
      {
        id: '6',
        username: 'LoudSpeaker',
        decibels: 92,
        rank: 6,
        gasFee: 25,
        isCurrentUser: false,
        badge: '🔊',
        avatar: '⚡'
      },
      {
        id: '7',
        username: 'Whisperer',
        decibels: 78,
        rank: 7,
        gasFee: 35,
        isCurrentUser: false,
        badge: '😶',
        avatar: '🤫'
      },
      {
        id: '8',
        username: 'QuietOne',
        decibels: 72,
        rank: 8,
        gasFee: 40,
        isCurrentUser: false,
        badge: '😶',
        avatar: '🔇'
      }
    ]
    setLeaderboard(mockData)
  }, [])

  const getBadgeColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400'
    if (rank === 2) return 'text-gray-300'
    if (rank === 3) return 'text-orange-400'
    if (rank <= 5) return 'text-red-400'
    if (rank <= 8) return 'text-blue-400'
    return 'text-gray-400'
  }

  const getGasFeeColor = (gasFee: number) => {
    if (gasFee === 0) return 'text-green-400'
    if (gasFee <= 20) return 'text-yellow-400'
    return 'text-red-400'
  }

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
          <h1 className="text-2xl font-bold gradient-text">
            🏆 Leaderboard
          </h1>
        </div>
        <div className="w-8"></div>
      </motion.div>

      {/* Tab Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-2 mb-6"
      >
        <div className="flex space-x-2">
          {[
            { key: 'this-room', label: 'This Room' },
            { key: 'today', label: 'Today' },
            { key: 'all-time', label: 'All Time' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedTab(tab.key as any)}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                selectedTab === tab.key
                  ? 'bg-blue-600 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6 mb-6"
      >
        <h2 className="text-lg font-semibold mb-4 text-center text-white/90">
          🥇 Top Screamers
        </h2>
        <div className="flex justify-center items-end space-x-4">
          {leaderboard.slice(0, 3).map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <div className={`text-4xl mb-2 ${index === 0 ? 'text-5xl' : index === 1 ? 'text-4xl' : 'text-3xl'}`}>
                {user.avatar}
              </div>
              <div className={`text-sm font-bold ${getBadgeColor(user.rank)}`}>
                {user.badge} #{user.rank}
              </div>
              <div className="text-xs text-white/80 font-medium">
                {user.username}
              </div>
              <div className="text-xs text-white/60">
                {user.decibels} dB
              </div>
              <div className={`text-xs font-bold ${getGasFeeColor(user.gasFee)}`}>
                ${user.gasFee} gas
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Full Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass rounded-2xl p-4"
      >
        <h2 className="text-lg font-semibold mb-4 text-white/90">
          📊 Full Rankings
        </h2>
        <div className="space-y-3">
          {leaderboard.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.05 }}
              className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                user.isCurrentUser
                  ? 'bg-blue-600/20 border border-blue-500/30'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">
                  {user.avatar}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-white">
                      {user.username}
                    </span>
                    {user.isCurrentUser && (
                      <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-white/60">
                    {user.decibels} dB • {user.badge} Rank #{user.rank}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-bold ${getGasFeeColor(user.gasFee)}`}>
                  ${user.gasFee}
                </div>
                <div className="text-xs text-white/60">
                  gas fee
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="glass rounded-2xl p-4 mt-6"
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-white">
              {leaderboard.length}
            </div>
            <div className="text-xs text-white/60">
              Total Screamers
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-green-400">
              {leaderboard.filter(u => u.gasFee === 0).length}
            </div>
            <div className="text-xs text-white/60">
              Free Gas Winners
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-yellow-400">
              {Math.max(...leaderboard.map(u => u.decibels))} dB
            </div>
            <div className="text-xs text-white/60">
              Highest Volume
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
