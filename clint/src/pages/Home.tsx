import { useNavigate } from 'react-router-dom'
import { ScanFace } from 'lucide-react'
import FaceScanIcon from '../components/FaceScanIcon'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-bg-primary">
      {/* Background gradient effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent-cyan/3 blur-[100px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/3 blur-[80px]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 flex items-center gap-2.5 px-6 py-5 z-10">
        <ScanFace className="w-8 h-8 text-accent-cyan" />
        <span className="text-base font-semibold text-text-primary tracking-wide">
          Face Auth System
        </span>
      </header>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4 animate-[fadeIn_0.8s_ease-out]">
        <FaceScanIcon />

        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight mb-3">
            Face Authentication System
          </h1>
          <p className="text-lg text-text-secondary font-light">
            Secure Login With Your Face
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={() => navigate('/login')}
            className="px-10 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg 
                       transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 
                       hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-10 py-3 bg-transparent border-2 border-border-light text-text-primary font-semibold 
                       rounded-lg transition-all duration-200 hover:border-primary/50 hover:bg-primary/5
                       hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Register
          </button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
    </div>
  )
}
