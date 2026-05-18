import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle, LayoutDashboard } from 'lucide-react'

export default function Success() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as { username?: string; message?: string } | null

  const username = state?.username || 'User'

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center py-20 animate-[fadeIn_0.5s_ease-out]">
      {/* Success icon */}
      <div className="w-28 h-28 rounded-full bg-success flex items-center justify-center mb-8 shadow-[0_0_60px_rgba(34,197,94,0.3)] animate-[bounceIn_0.6s_ease-out]">
        <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
      </div>

      {/* Text */}
      <h1 className="text-3xl font-bold text-text-primary mb-3">Login Successful</h1>
      <p className="text-lg text-text-secondary mb-10">
        Welcome back, <span className="text-text-primary font-medium">{username}</span>!
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 px-10 py-3.5 bg-primary hover:bg-primary-hover text-white 
                   font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary/25 
                   hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
      >
        <LayoutDashboard className="w-5 h-5" />
        Go to Dashboard
      </button>
    </div>
  )
}
