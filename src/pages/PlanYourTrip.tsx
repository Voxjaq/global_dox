import { useState } from 'react'
import type { FormEvent } from 'react'

export default function PlanYourTrip() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    contactMethod: 'email',
    destination: '',
    dates: '',
    travelers: '2',
    budget: '',
    style: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // In production: send to backend / email service
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[var(--color-cream)] px-6">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-navy)]/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[var(--color-navy)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-serif text-3xl text-[var(--color-ink)] mb-4">
            Thank you
          </h1>
          <p className="text-[var(--color-muted)] leading-relaxed mb-8">
            We’ve received your details and will be in touch within 24–48 hours. We’re looking forward to shaping your journey.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-expensive-secondary text-sm"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[var(--color-cream)]">
      <section className="pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-[var(--color-gold)] text-sm tracking-[0.25em] uppercase mb-4">
            Begin Here
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-ink)] mb-6">
            Plan Your Trip
          </h1>
          <p className="text-[var(--color-muted)] text-lg">
            Share a few details about the journey you have in mind. The more we know, the better we can design it for you.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto px-6 space-y-10"
        >
          {/* Personal */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5">
            <h2 className="font-serif text-xl text-[var(--color-ink)] mb-6">
              Your details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Full name *
                </label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20 focus:border-[var(--color-navy)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20 focus:border-[var(--color-navy)]"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Phone / WhatsApp
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20 focus:border-[var(--color-navy)]"
                  placeholder="+233 ..."
                />
              </div>
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Preferred contact
                </label>
                <select
                  name="contactMethod"
                  value={formData.contactMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                >
                  <option value="email">Email</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="phone">Phone call</option>
                </select>
              </div>
            </div>
          </div>

          {/* Trip basics */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5">
            <h2 className="font-serif text-xl text-[var(--color-ink)] mb-6">
              Trip details
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Destination interest
                </label>
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                  placeholder="e.g. Morocco, Zanzibar, Cape Town, or open to ideas"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-2">
                    Approximate dates or flexibility
                  </label>
                  <input
                    name="dates"
                    value={formData.dates}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                    placeholder="e.g. June 2027 or flexible"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-2">
                    Number of travellers
                  </label>
                  <select
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                  >
                    {[1, 2, 3, 4, 5, 6, '7+'].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Budget range (optional)
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                >
                  <option value="">Prefer not to say</option>
                  <option value="under-3k">Under $3,000 per person</option>
                  <option value="3-6k">$3,000 – $6,000 per person</option>
                  <option value="6-10k">$6,000 – $10,000 per person</option>
                  <option value="10k+">$10,000+ per person</option>
                </select>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5">
            <h2 className="font-serif text-xl text-[var(--color-ink)] mb-6">
              Style & preferences
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Trip style
                </label>
                <select
                  name="style"
                  value={formData.style}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
                >
                  <option value="">Select a style</option>
                  <option value="relaxation">Relaxation & wellness</option>
                  <option value="cultural">Cultural immersion</option>
                  <option value="adventure">Adventure & nature</option>
                  <option value="luxury">Quiet luxury</option>
                  <option value="family">Family</option>
                  <option value="honeymoon">Honeymoon / romantic</option>
                  <option value="mixed">A mix of the above</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[var(--color-muted)] mb-2">
                  Tell us more about the trip you imagine
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20 resize-none"
                  placeholder="Pace, must-see places, special occasions, dietary needs, accessibility, or anything else that matters to you..."
                />
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <button type="submit" className="btn-expensive-primary min-w-[220px]">
              Submit Inquiry
            </button>
            <p className="text-sm text-[var(--color-muted)] mt-4">
              We’ll reply within 24–48 hours.
            </p>
          </div>
        </form>
      </section>
    </div>
  )
}
