import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera as CameraIcon, X, CheckCircle, AlertCircle } from 'lucide-react'
import Camera from '../components/Camera'
import { registerUser } from '../api'

export default function Register() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [step, setStep] = useState<'form' | 'camera' | 'processing' | 'success' | 'error'>('form')
  const [message, setMessage] = useState('')
  const [cameraActive, setCameraActive] = useState(false)

  const handleStartCapture = () => {
    if (username.trim().length < 3) {
      setMessage('Username must be at least 3 characters')
      return
    }
    setStep('camera')
    setCameraActive(true)
    setMessage('')
  }

  const handleCapture = useCallback(async (blob: Blob) => {
    setCameraActive(false)
    setStep('processing')
    setMessage('Registering your face...')

    try {
      const result = await registerUser(username.trim(), blob)
      if (result.success) {
        setStep('success')
        setMessage(result.message)
      } else {
        setStep('error')
        setMessage(result.message)
      }
    } catch {
      setStep('error')
      setMessage('Failed to connect to server. Make sure the Flask backend is running.')
    }
  }, [username])

  const handleCancel = () => {
    setCameraActive(false)
    setStep('form')
    setMessage('')
  }

  const handleCaptureClick = () => {
    const trigger = document.querySelector<HTMLButtonElement>('[data-capture-trigger]')
    trigger?.click()
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-[fadeIn_0.4s_ease-out]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Register</h1>
        <p className="text-text-secondary">Capture your face to create account</p>
      </div>

      {/* Form step */}
      {step === 'form' && (
        <div className="flex flex-col items-center gap-6">
          <div className="w-full max-w-sm">
            <label htmlFor="username" className="block text-sm font-medium text-text-secondary mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 bg-bg-input border border-border rounded-lg text-text-primary 
                         placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 
                         focus:ring-primary/50 transition-all"
            />
            {message && (
              <p className="text-danger text-sm mt-2">{message}</p>
            )}
          </div>

          <button
            onClick={handleStartCapture}
            className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-hover text-white 
                       font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary/25 
                       hover:shadow-primary/40 cursor-pointer"
          >
            <CameraIcon className="w-5 h-5" />
            Open Camera
          </button>
        </div>
      )}

      {/* Camera step */}
      {step === 'camera' && (
        <div className="flex flex-col items-center gap-6">
          <Camera onCapture={handleCapture} isActive={cameraActive} />

          <div className="flex items-center gap-4">
            <button
              onClick={handleCaptureClick}
              className="flex items-center gap-2 px-8 py-3 bg-success hover:bg-success/90 text-white 
                         font-semibold rounded-lg transition-all duration-200 shadow-lg cursor-pointer"
            >
              <CameraIcon className="w-5 h-5" />
              Capture
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-8 py-3 bg-danger hover:bg-danger-hover text-white 
                         font-semibold rounded-lg transition-all duration-200 shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Processing step */}
      {step === 'processing' && (
        <div className="flex flex-col items-center gap-4 py-12">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-accent-cyan font-medium">{message}</p>
        </div>
      )}

      {/* Success step */}
      {step === 'success' && (
        <div className="flex flex-col items-center gap-5 py-12 animate-[fadeIn_0.4s_ease-out]">
          <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">Registration Successful!</h2>
          <p className="text-text-secondary">{message}</p>
          <button
            onClick={() => navigate('/login')}
            className="mt-4 px-8 py-3 bg-primary hover:bg-primary-hover text-white font-semibold 
                       rounded-lg transition-all duration-200 cursor-pointer"
          >
            Go to Login
          </button>
        </div>
      )}

      {/* Error step */}
      {step === 'error' && (
        <div className="flex flex-col items-center gap-5 py-12 animate-[fadeIn_0.4s_ease-out]">
          <div className="w-20 h-20 rounded-full bg-danger/20 flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-danger" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary">Registration Failed</h2>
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
