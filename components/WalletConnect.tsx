'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface WalletConnectProps {
  onConnect: () => void
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    // Simulate wallet connection delay
    setTimeout(() => {
      setIsConnecting(false)
      onConnect()
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-md w-full"
      >
        {/* Logo/Title */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
          className="mb-8"
        >
          <h1 className="text-6xl font-black gradient-text mb-4">
            SCREAM
          </h1>
          <h2 className="text-2xl font-bold text-white/90 mb-2">
            POOL
          </h2>
          <p className="text-white/70 text-sm">
            The loudest crypto swap experience
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass rounded-3xl p-8 mb-6"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">🔊</span>
            </div>
            
            <h3 className="text-xl font-bold mb-3">
              Ready to Scream?
            </h3>
            
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Connect your wallet and join the loudest crypto swap experience. 
              Scream your way to zero gas fees! 🚀
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 touch-feedback"
            >
              {isConnecting ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Connecting...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <span className="mr-2">🔗</span>
                  Connect Wallet
                </div>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-center text-white/60 text-sm">
            <span className="mr-2">🎯</span>
            Loudest users get $0 gas fees
          </div>
          <div className="flex items-center justify-center text-white/60 text-sm">
            <span className="mr-2">🏆</span>
            Real-time rankings & leaderboards
          </div>
          <div className="flex items-center justify-center text-white/60 text-sm">
            <span className="mr-2">⚡</span>
            Instant swaps with your voice
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
