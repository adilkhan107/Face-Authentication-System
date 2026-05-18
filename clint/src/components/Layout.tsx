import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-bg-primary">
      <Sidebar />
      <main className="flex-1 flex flex-col items-center justify-start p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
