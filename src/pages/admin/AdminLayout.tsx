import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut } from 'lucide-react'

export default function AdminLayout() {
  const { signOut, user } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <header className="bg-white border-b border-black/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/admin" className="font-serif text-xl text-[var(--color-navy)]">
              Lumina Admin
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link
                to="/testimonials"
                className="text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                Testimonials
              </Link>
              <Link
                to="/"
                className="text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                target="_blank"
              >
                View Site ↗
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--color-muted)] hidden sm:inline">
              {user?.email}
            </span>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
