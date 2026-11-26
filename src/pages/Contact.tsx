import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <div className="bg-[var(--color-cream)]">
      <section className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[var(--color-gold)] text-sm tracking-[0.25em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-ink)] mb-6">
            We’re here when you’re ready
          </h1>
          <p className="text-[var(--color-muted)] text-lg">
            Prefer a conversation before filling out a form? Reach out directly.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5">
            <h2 className="font-serif text-xl mb-6 text-[var(--color-ink)]">
              Direct contact
            </h2>
            <ul className="space-y-5 text-[var(--color-muted)]">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)] mb-1">
                  Email
                </span>
                hello@luminajourneys.com
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)] mb-1">
                  Phone
                </span>
                +233 20 000 0000
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)] mb-1">
                  WhatsApp
                </span>
                Available daily 9am – 7pm GMT
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5 flex flex-col justify-center">
            <h2 className="font-serif text-xl mb-4 text-[var(--color-ink)]">
              Prefer a structured start?
            </h2>
            <p className="text-[var(--color-muted)] mb-8 leading-relaxed">
              Use our planning form to share your vision in detail. It helps us prepare thoughtful recommendations from the first conversation.
            </p>
            <Link to="/plan-your-trip" className="btn-expensive-primary self-start">
              Plan Your Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
