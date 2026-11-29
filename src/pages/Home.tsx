import { Link } from 'react-router-dom'
import bgimage from '../assets/global-dox.jpeg'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-[var(--color-navy)]">
          {/* Placeholder for hero image - replace with real high-quality photo */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy)] via-[#163a6b] to-[#0a1f3a] opacity-90" />
          <div 
          style = {{backgroundImage: `url("${bgimage}")`}}
          className={`absolute inset-0 bg-[url('/src/assets/global-dox.jpeg)] bg-cover bg-[center_20%] opacity-40 mix-blend-overlay`} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <p className="text-[var(--color-gold)] text-sm tracking-[0.25em] uppercase mb-6">
              Luxury Travel Experiences
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-8">
              Travel with intention. Arrive transformed.
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
              We craft private journeys that go beyond the ordinary thoughtful itineraries, exceptional stays, and moments that stay with you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/plan-your-trip" className="btn-expensive-gold rounded-md pd-10">
                Plan Your Journey
              </Link>
              <Link to="/about" className="btn-expensive-secondary border-white/40 text-white hover:bg-white/10 hover:border-white">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="py-24 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-ink)] mb-6">
            Designed for those who travel differently
          </h2>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            Every itinerary is personal. We listen first, then design experiences that match your pace, your curiosity, and your idea of luxury.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-center text-[var(--color-ink)] mb-16">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Share your vision',
                text: 'Tell us about the trip you imagine — destinations, pace, interests, and any special requests.',
              },
              {
                step: '02',
                title: 'We design the journey',
                text: 'Our team curates a thoughtful itinerary with hand-selected stays, experiences, and logistics.',
              },
              {
                step: '03',
                title: 'Travel with ease',
                text: 'From the moment you leave until you return, we remain available so you can simply enjoy the journey.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center md:text-left">
                <span className="text-[var(--color-gold)] text-sm tracking-widest font-medium">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl mt-3 mb-3 text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="text-[var(--color-muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-[var(--color-navy)] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Ready to begin?
          </h2>
          <p className="text-white/70 mb-10">
            Share a few details and we’ll start shaping your next journey.
          </p>
          <Link to="/plan-your-trip" className="btn-expensive-gold">
            Start Planning
          </Link>
        </div>
      </section>
    </div>
  )
}
