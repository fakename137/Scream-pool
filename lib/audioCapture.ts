export interface AudioCaptureResult {
  userId: string
  decibels: number
  isValidPhrase: boolean
  timestamp: number
  duration: number
  peakDecibels: number
}

export class AudioCapture {
  private audioContext: AudioContext | null = null
  private analyser: AnalyserNode | null = null
  private microphone: MediaStreamAudioSourceNode | null = null
  private stream: MediaStream | null = null
  private dataArray: Float32Array | null = null
  private isRecording = false
  private startTime = 0
  private peakDecibels = 0
  private decibelHistory: number[] = []

  async initialize(): Promise<boolean> {
    try {
      // Request microphone access
      this.stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        } 
      })

      // Create audio context
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      this.analyser = this.audioContext.createAnalyser()
      this.microphone = this.audioContext.createMediaStreamSource(this.stream)

      // Configure analyser
      this.analyser.fftSize = 2048
      this.analyser.smoothingTimeConstant = 0.8
      this.microphone.connect(this.analyser)

      // Initialize data array
      const bufferLength = this.analyser.frequencyBinCount
      this.dataArray = new Float32Array(bufferLength)

      return true
    } catch (error) {
      console.error('Failed to initialize audio capture:', error)
      return false
    }
  }

  startRecording(): void {
    if (!this.analyser || !this.dataArray) return

    this.isRecording = true
    this.startTime = Date.now()
    this.peakDecibels = 0
    this.decibelHistory = []

    this.record()
  }

  private record(): void {
    if (!this.isRecording || !this.analyser || !this.dataArray) return

    // Get time domain data
    this.analyser.getFloatTimeDomainData(this.dataArray)

    // Calculate RMS (Root Mean Square)
    let sum = 0
    for (let i = 0; i < this.dataArray.length; i++) {
      sum += this.dataArray[i] * this.dataArray[i]
    }
    const rms = Math.sqrt(sum / this.dataArray.length)

    // Convert RMS to decibels
    const decibels = rms > 0 ? 20 * Math.log10(rms) + 100 : 0
    const clampedDecibels = Math.max(0, Math.min(120, decibels))

    // Track peak and history
    this.peakDecibels = Math.max(this.peakDecibels, clampedDecibels)
    this.decibelHistory.push(clampedDecibels)

    // Continue recording
    requestAnimationFrame(() => this.record())
  }

  stopRecording(): AudioCaptureResult {
    this.isRecording = false
    const duration = (Date.now() - this.startTime) / 1000

    // Calculate average decibels
    const avgDecibels = this.decibelHistory.length > 0 
      ? this.decibelHistory.reduce((sum, db) => sum + db, 0) / this.decibelHistory.length
      : 0

    return {
      userId: 'user-' + Date.now(), // In real app, this would be from wallet
      decibels: Math.round(avgDecibels),
      isValidPhrase: true, // Will be set by speech recognition
      timestamp: Date.now(),
      duration,
      peakDecibels: Math.round(this.peakDecibels)
    }
  }

  getCurrentDecibels(): number {
    if (!this.analyser || !this.dataArray) return 0

    this.analyser.getFloatTimeDomainData(this.dataArray)
    let sum = 0
    for (let i = 0; i < this.dataArray.length; i++) {
      sum += this.dataArray[i] * this.dataArray[i]
    }
    const rms = Math.sqrt(sum / this.dataArray.length)
    const decibels = rms > 0 ? 20 * Math.log10(rms) + 100 : 0
    return Math.max(0, Math.min(120, Math.round(decibels)))
  }

  cleanup(): void {
    this.isRecording = false
    
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop())
      this.stream = null
    }

    if (this.audioContext) {
      this.audioContext.close()
      this.audioContext = null
    }

    this.analyser = null
    this.microphone = null
    this.dataArray = null
  }

  // Anti-cheat validation
  validateResult(result: AudioCaptureResult): boolean {
    // Reject impossible decibel levels
    if (result.decibels > 130 || result.decibels < 20) {
      return false
    }

    // Require minimum duration
    if (result.duration < 1.5) {
      return false
    }

    // Check for bot patterns (repeated identical values)
    const uniqueDecibels = new Set(this.decibelHistory.map(db => Math.round(db)))
    if (uniqueDecibels.size < 3) {
      return false
    }

    return true
  }
}
