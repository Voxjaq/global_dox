import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CircularTestimonials from '../components/CircularTestimonials'
import { supabase } from '../lib/supabase'
import type { Testimonial } from '../types/testimonial'

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })

      if (!error && data) {
        setTestimonials(data)
      }
      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className="bg-[var(--color-cream)]">
      <section className="pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[var(--color-gold)] text-sm tracking-[0.25em] uppercase mb-4">
            Client Stories
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-ink)] mb-6">
            Voices from the journey
          </h1>
          <p className="text-[var(--color-muted)] text-lg">
            Real experiences from travellers who trusted us with their time and curiosity.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6">
        {loading ? (
          <div className="text-center py-20 text-[var(--color-muted)]">
            Loading stories...
          </div>
        ) : (
          <CircularTestimonials testimonials={testimonials} />
        )}
      </section>

      <section className="py-20 bg-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-ink)] mb-6">
            Ready for your own story?
          </h2>
          <Link to="/plan-your-trip" className="btn-expensive-primary">
            Plan Your Trip
          </Link>
        </div>
      </section>
    </div>
  )
}
