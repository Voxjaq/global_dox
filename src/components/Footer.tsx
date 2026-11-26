import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] text-white/90">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-white mb-4">Lumina Journeys</h3>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Curated luxury travel experiences designed for those who seek meaning in every journey.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link to="/plan-your-trip" className="hover:text-white transition-colors">Plan Your Trip</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5">Connect</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>hello@luminajourneys.com</li>
              <li>+233 20 000 0000</li>
              <li>WhatsApp available</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Lumina Journeys. All rights reserved.</p>
          <p>Crafted with care for the discerning traveller.</p>
        </div>
      </div>
    </footer>
  )
}
