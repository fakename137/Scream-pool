# 🎤 Scream Pool - Crypto Swap Experience

A mobile-first, interactive crypto swap experience where users scream their way to zero gas fees! Built with Next.js, TypeScript, and Framer Motion.

## 🚀 Features

- **Mobile-First Design**: Optimized for iPhone/Android in portrait mode
- **Real-Time Scream Interface**: Hold-to-scream button with live decibel meter
- **Dynamic Rankings**: Real-time leaderboard with gas fee distribution
- **Glassmorphism UI**: Modern dark mode design with glass effects
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Soundwave Visualizer**: Animated bars that respond to scream intensity
- **Confetti Effects**: Celebration animations for winners
- **Mock Data**: No backend required - fully functional with simulated data

## 🎯 Core Concept

Users join live rooms (e.g., ETH → MONAD) and simultaneously scream the output token name. The app measures peak decibel levels and ranks participants:

- **Loudest users**: $0 gas fees 🎉
- **Quietest users**: 2x gas fees 💀
- **Real-time rankings**: Live leaderboard updates

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Canvas Confetti** - Celebration effects

## 🎨 Design Features

- **Dark Mode**: Sleek gradient backgrounds
- **Glassmorphism**: Frosted glass card effects
- **Responsive**: Mobile-first with touch optimizations
- **Micro-interactions**: Button pulses, hover effects, touch feedback
- **Typography**: Bold, Gen-Z friendly messaging
- **Color System**: Blue/purple gradients with accent colors

## 📱 Screens

1. **Wallet Connect**: Mock wallet connection with loading states
2. **Room Selector**: Choose token pairs or join active rooms
3. **Live Room**: Countdown → Hold-to-scream → Real-time dB meter
4. **Result Screen**: Performance summary with confetti for winners
5. **Leaderboard**: Rankings with badges and stats

## 🎮 Interactions

- **Hold-to-Scream**: Touch and hold button to activate microphone simulation
- **Real-time dB Meter**: Animated progress bar with color coding
- **Soundwave Visualizer**: 8 animated bars responding to volume
- **Confetti**: Automatic celebration for top 3 performers
- **Smooth Transitions**: Page-to-page animations with Framer Motion

## 🏆 Badges & Rankings

- 🥇 **Scream God** (Rank 1)
- 🥈 **Lung Emperor** (Rank 2) 
- 🥉 **Voice Champion** (Rank 3)
- 🔥 **Scream Warrior** (Ranks 4-5)
- 💪 **Loud Speaker** (Ranks 6-8)
- 😶 **Whisperer** (Bottom ranks)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## 📱 Mobile Testing

The app is optimized for mobile devices. Test on:
- iPhone (Safari)
- Android (Chrome)
- Mobile browser dev tools

## 🎨 Customization

- **Colors**: Modify `tailwind.config.js` for theme colors
- **Animations**: Adjust Framer Motion variants in components
- **Mock Data**: Update data in component state for different scenarios
- **Styling**: Customize glassmorphism effects in `globals.css`

## 🔧 Mock Data

The app uses simulated data for:
- Decibel levels (60-120 dB range)
- User rankings (1-12 participants)
- Gas fees ($0 for top 3, scaling up for others)
- Room participants and volumes

## 🎯 Future Enhancements

- Real microphone integration
- WebRTC for live audio streaming
- Smart contract integration
- User authentication
- Persistent leaderboards
- Social features and sharing

## 📄 License

MIT License - feel free to use for your own projects!

---

**Built with ❤️ for the crypto community. Scream loud, pay less! 🎤💰**
