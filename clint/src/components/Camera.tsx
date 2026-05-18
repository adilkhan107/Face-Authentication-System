import { useRef, useEffect, useState, useCallback } from 'react'

interface CameraProps {
  onCapture?: (blob: Blob) => void
  isActive: boolean
}

export default function Camera({ onCapture, isActive }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animFrameRef = useRef<number>(0)
  const [status, setStatus] = useState<'idle' | 'initializing' | 'active' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [faceDetected, setFaceDetected] = useState(false)

  const startCamera = useCallback(async () => {
    try {
      setStatus('initializing')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
      })
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setStatus('active')
        drawOverlay()
      }
    } catch (err: unknown) {
      let msg = 'Could not access camera'
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError') {
          msg = 'Camera permission denied. Allow camera access in your browser and retry.'
        } else if (err.name === 'NotFoundError') {
          msg = 'No camera found. Please connect a camera and retry.'
        } else if (err.name === 'NotReadableError') {
          msg = 'Camera is in use by another app. Close it and retry.'
        } else {
          msg = err.message
        }
      }
      setErrorMessage(msg)
      setStatus('error')
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current)
    }
    setStatus('idle')
  }, [])

  const drawOverlay = useCallback(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480

    const draw = () => {
      if (!video || video.readyState < 2) {
        animFrameRef.current = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

      // Simulated face detection bounding box (center region)
      const boxW = canvas.width * 0.3
      const boxH = canvas.height * 0.4
      const boxX = (canvas.width - boxW) / 2
      const boxY = (canvas.height - boxH) / 2 - 20

      ctx.strokeStyle = '#22c55e'
      ctx.lineWidth = 3
      ctx.strokeRect(boxX, boxY, boxW, boxH)

      // Corner accents
      const cornerLen = 20
      ctx.lineWidth = 4
      ctx.strokeStyle = '#22c55e'

      // Top-left
      ctx.beginPath()
      ctx.moveTo(boxX, boxY + cornerLen)
      ctx.lineTo(boxX, boxY)
      ctx.lineTo(boxX + cornerLen, boxY)
      ctx.stroke()

      // Top-right
      ctx.beginPath()
      ctx.moveTo(boxX + boxW - cornerLen, boxY)
      ctx.lineTo(boxX + boxW, boxY)
      ctx.lineTo(boxX + boxW, boxY + cornerLen)
      ctx.stroke()

      // Bottom-left
      ctx.beginPath()
      ctx.moveTo(boxX, boxY + boxH - cornerLen)
      ctx.lineTo(boxX, boxY + boxH)
      ctx.lineTo(boxX + cornerLen, boxY + boxH)
      ctx.stroke()

      // Bottom-right
      ctx.beginPath()
      ctx.moveTo(boxX + boxW - cornerLen, boxY + boxH)
      ctx.lineTo(boxX + boxW, boxY + boxH)
      ctx.lineTo(boxX + boxW, boxY + boxH - cornerLen)
      ctx.stroke()

      setFaceDetected(true)

      animFrameRef.current = requestAnimationFrame(draw)
    }

    draw()
  }, [])

  useEffect(() => {
    if (isActive) {
      startCamera()
    } else {
      stopCamera()
    }
    return () => stopCamera()
  }, [isActive, startCamera, stopCamera])

  const captureFrame = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    // Ensure video has valid dimensions and is actually playing
    const w = video.videoWidth
    const h = video.videoHeight
    if (!w || !h || video.readyState < 2) {
      console.warn('[Camera] Video not ready, readyState=', video.readyState, 'size=', w, h)
      return
    }

    const captureCanvas = document.createElement('canvas')
    captureCanvas.width = w
    captureCanvas.height = h
    const ctx = captureCanvas.getContext('2d')
    if (!ctx) return

    // Draw raw video frame — no overlay
    ctx.drawImage(video, 0, 0, w, h)

    // Verify we got actual pixel data (not black frame)
    const pixel = ctx.getImageData(0, 0, 1, 1).data
    console.log('[Camera] First pixel RGBA:', pixel[0], pixel[1], pixel[2], pixel[3])

    captureCanvas.toBlob(
      (blob) => {
        if (blob && onCapture) {
          console.log('[Camera] Captured blob size:', blob.size, 'bytes')
          onCapture(blob)
        }
      },
      'image/jpeg',
      0.95
    )
  }, [onCapture])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative rounded-xl overflow-hidden border-2 border-border bg-black shadow-2xl">
        <video
          ref={videoRef}
          className="hidden"
          autoPlay
          playsInline
          muted
        />
        <canvas
          ref={canvasRef}
          className="w-full max-w-[640px] h-auto block"
          width={640}
          height={480}
        />
        {status === 'initializing' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-accent-cyan border-t-transparent rounded-full animate-spin" />
              <span className="text-accent-cyan text-sm font-medium">Initializing camera...</span>
            </div>
          </div>
        )}
        {status === 'error' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="flex flex-col items-center gap-3 text-danger px-6 text-center">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">{errorMessage}</span>
              <button
                type="button"
                onClick={startCamera}
                className="mt-1 px-4 py-1.5 bg-danger/20 hover:bg-danger/30 border border-danger/50 
                           text-danger text-xs font-semibold rounded-lg transition-all"
              >
                Retry
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Status indicator */}
      {status === 'active' && faceDetected && (
        <div className="flex items-center gap-2 text-success text-sm font-medium animate-pulse">
          <div className="w-2 h-2 rounded-full bg-success" />
          Face detected
        </div>
      )}

      {/* Expose capture method via callback prop */}
      {status === 'active' && onCapture && (
        <button
          type="button"
          onClick={captureFrame}
          className="sr-only"
          aria-label="Capture frame"
          data-capture-trigger
        />
      )}
    </div>
  )
}

export { type CameraProps }
