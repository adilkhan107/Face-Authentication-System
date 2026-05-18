import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera as CameraIcon, AlertCircle } from 'lucide-react'
import Camera from '../components/Camera'
import { loginUser } from '../api'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [step, setStep] = useState<'form' | 'camera' | 'processing' | 'error'>('form')
  const [message, setMessage] = useState('')
  const [cameraActive, setCameraActive] = useState(false)

  const handleStartAuth = () => {
    if (!username.trim()) {
      setMessage('Please enter your username')
      return
    }
    setStep('camera')
    setCameraActive(true)
    setMessage('')
  }

  const handleCapture = useCallback(async (blob: Blob) => {
    setCameraActive(false)
    setStep('processing')
    setMessage('Authenticating...')

    try {
      const result = await loginUser(username.trim(), blob)
      if (result.success) {
        navigate('/success', { state: { username: username.trim(), message: result.message } })
      } else {
        setStep('error')
        setMessage(result.message)
      }
    } catch {
      setStep('error')
      setMessage('Failed to connect to server. Make sure the Flask backend is running.')
    }
  }, [username, navigate])

  const handleCaptureClick = () => {
    const trigger = document.querySelector<HTMLButtonElement>('[data-capture-trigger]')
    trigger?.click()
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-[fadeIn_0.4s_ease-out]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Login</h1>
        <p className="text-text-secondary">Authenticate using your face</p>
      </div>

      {/* Form step */}
      {step === 'form' && (
        <div className="flex flex-col items-center gap-6">
          <div className="w-full max-w-sm">
            <label htmlFor="login-username" className="block text-sm font-medium text-text-secondary mb-2">
              Username
            </label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 bg-bg-input border border-border rounded-lg text-text-primary 
                         placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 
                         focus:ring-primary/50 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleStartAuth()}
            />
            {message && (
              <p className="text-danger text-sm mt-2">{message}</p>
            )}
          </div>

          <button
            onClick={handleStartAuth}
            className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-hover text-white 
                       font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary/25 
                       hover:shadow-primary/40 cursor-pointer"
          >
            <CameraIcon className="w-5 h-5" />
            Start Authentication
          </button>
        </div>
      )}

      {/* Camera step */}
      {step === 'camera' && (
        <div className="flex flex-col items-center gap-6">
          <Camera onCapture={handleCapture} isActive={cameraActive} />

          <div className="flex items-center gap-2 text-accent-cyan text-sm font-medium">
            <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            Camera active — Position your face in the frame
          </div>

          <button
            onClick={handleCaptureClick}
            className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-hover text-white 
                       font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary/25 cursor-pointer"
          >
            <CameraIcon className="w-5 h-5" />
            Start Authentication
          </button>
        </div>
      )}

      {/* Processing step */}
      {step === 'processing' && (
        <div className="flex flex-col items-center gap-4 py-12">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-accent-cyan font-medium">{message}</p>
        </div>
      )}

      {/* Error step */}
      {step === 'error' && (
        <div className="flex flex-col items-center gap-5 py-12 animate-[fadeIn_0.4s_ease-out]">
          <div className="w-20 h-20 rounded-full bg-danger/20 flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-danger" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">Authentication Failed</h2>
          <p className="text-text-secondary">{message}</p>
          <button
            onClick={() => { setStep('form'); setMessage(''); }}
            className="mt-4 px-8 py-3 bg-primary hover:bg-primary-hover text-white font-semibold 
                       rounded-lg transition-all duration-200 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}
