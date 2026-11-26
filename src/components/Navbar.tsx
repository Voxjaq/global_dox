import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-cream)]/95 backdrop-blur-sm border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-medium tracking-tight text-[var(--color-navy)]">
              Lumina
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)] hidden sm:inline">
              Journeys
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors ${
                    isActive
                      ? 'text-[var(--color-navy)] font-medium'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/plan-your-trip"
              className="btn-expensive-primary hidden sm:inline-flex text-xs"
            >
              Plan Your Trip
            </Link>

            <button
              className="md:hidden p-2 text-[var(--color-ink)]"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-black/5 bg-[var(--color-cream)]">
          <nav className="flex flex-col px-6 py-6 gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-base py-2 ${
                    isActive
                      ? 'text-[var(--color-navy)] font-medium'
                      : 'text-[var(--color-muted)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/plan-your-trip"
              onClick={() => setOpen(false)}
              className="btn-expensive-primary mt-4 text-center text-xs"
            >
              Plan Your Trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
