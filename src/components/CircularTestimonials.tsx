import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Testimonial } from '../types/testimonial'

interface Props {
  testimonials: Testimonial[]
}

export default function CircularTestimonials({ testimonials }: Props) {
  const [active, setActive] = useState(0)
  const total = testimonials.length

  if (total === 0) {
    return (
      <div className="text-center py-20 text-[var(--color-muted)]">
        No testimonials available yet.
      </div>
    )
  }

  const next = () => setActive((prev) => (prev + 1) % total)
  const prev = () => setActive((prev) => (prev - 1 + total) % total)

  const current = testimonials[active]

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Desktop Layout: Image left + Text right */}
      <div className="hidden md:grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image Stack */}
        <div className="relative h-[480px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.92, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.92, x: 20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[320px] h-[420px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src={current.image_url}
                alt={current.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute -left-6 top-8 w-[280px] h-[380px] rounded-2xl bg-[var(--color-navy)]/10 -z-10 rotate-[-6deg]" />
          <div className="absolute -right-4 bottom-4 w-[260px] h-[360px] rounded-2xl bg-[var(--color-gold)]/10 -z-10 rotate-[4deg]" />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-[var(--color-muted)] text-sm tracking-wide uppercase mb-3">
                {current.designation}
              </p>
              <h3 className="font-serif text-3xl text-[var(--color-ink)] mb-6">
                {current.name}
              </h3>
              <blockquote className="text-lg leading-relaxed text-[var(--color-ink)]/80 mb-10">
                “{current.quote}”
              </blockquote>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              className="btn-expensive-secondary w-12 h-12 !p-0 rounded-full"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="btn-expensive-secondary w-12 h-12 !p-0 rounded-full"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>

            <div className="ml-4 flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === active
                      ? 'bg-[var(--color-navy)] w-6'
                      : 'bg-[var(--color-navy)]/25'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout: Text on image + buttons below */}
      <div className="md:hidden">
        <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={current.image_url}
              alt={current.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-white/70 text-xs tracking-wide uppercase mb-1">
                  {current.designation}
                </p>
                <h3 className="font-serif text-xl mb-3">{current.name}</h3>
                <p className="text-sm leading-relaxed text-white/90 line-clamp-4">
                  “{current.quote}”
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="btn-expensive-secondary w-12 h-12 !p-0 rounded-full"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="btn-expensive-primary w-12 h-12 !p-0 rounded-full"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === active ? 'bg-[var(--color-navy)] w-5' : 'bg-[var(--color-navy)]/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
