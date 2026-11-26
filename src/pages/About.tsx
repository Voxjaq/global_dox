export default function About() {
  return (
    <div className="bg-[var(--color-cream)]">
      {/* Hero */}
      <section className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[var(--color-gold)] text-sm tracking-[0.25em] uppercase mb-4">
            Our Story
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-ink)] mb-8">
            Travel is more than movement
          </h1>
          <p className="text-lg text-[var(--color-muted)] leading-relaxed">
            Lumina Journeys was founded on a simple belief: the best trips are the ones that feel personal. We exist to design journeys that respect your time, your curiosity, and your sense of what luxury truly means.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg mx-auto text-[var(--color-muted)] space-y-6">
            <p>
              We began as a small team of travellers who were tired of generic packages and crowded itineraries. What started as helping friends plan meaningful trips grew into a dedicated practice of crafting private, thoughtfully designed experiences.
            </p>
            <p>
              Today we work with a carefully selected network of hotels, guides, and local experts across destinations we know deeply. Every recommendation is made from experience, not from a catalogue.
            </p>
            <p>
              Our clients value discretion, quality, and the freedom to travel at their own rhythm. We handle the complexity so they can focus on the moments that matter.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-center text-[var(--color-ink)] mb-16">
            What guides us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Intention',
                text: 'Every detail is chosen with purpose. We design for the feeling of a journey, not just the checklist.',
              },
              {
                title: 'Quiet Luxury',
                text: 'True luxury is space, time, and seamless experiences — not logos or noise.',
              },
              {
                title: 'Personal Care',
                text: 'We remain available before, during, and after your trip. You are never just another booking.',
              },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <h3 className="font-serif text-xl text-[var(--color-ink)] mb-4">
                  {value.title}
                </h3>
                <p className="text-[var(--color-muted)] leading-relaxed">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
