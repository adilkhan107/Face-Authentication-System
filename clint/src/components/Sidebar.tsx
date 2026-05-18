import { NavLink } from 'react-router-dom'
import { Home, UserPlus, LogIn, Info, ScanFace } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/register', label: 'Register', icon: UserPlus },
  { to: '/login', label: 'Login', icon: LogIn },
  { to: '/about', label: 'About', icon: Info },
]

export default function Sidebar() {
  return (
    <aside className="w-[200px] min-h-screen bg-bg-sidebar border-r border-border flex flex-col shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-6">
        <ScanFace className="w-8 h-8 text-accent-cyan" />
        <span className="text-sm font-semibold text-text-primary tracking-wide">
          Face Auth System
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-3 mt-2 flex-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-sidebar-active text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
              }`
            }
          >
            <Icon className="w-[18px] h-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 text-xs text-text-muted">
        © 2024 Face Auth System
      </div>
    </aside>
  )
}
