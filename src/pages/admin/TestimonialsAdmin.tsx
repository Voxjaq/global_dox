import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import type { Testimonial } from '../../types/testimonial'
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react'
import TestimonialForm from '../../components/admin/TestimonialForm'

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Testimonial | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const fetchTestimonials = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      setError(error.message)
    } else {
      setTestimonials(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return

    const { error } = await supabase.from('testimonials').delete().eq('id', id)
    if (error) {
      alert(error.message)
      return
    }
    fetchTestimonials()
  }

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const index = testimonials.findIndex((t) => t.id === id)
    if (index === -1) return

    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= testimonials.length) return

    const current = testimonials[index]
    const swapWith = testimonials[newIndex]

    // Swap sort_order values
    await supabase
      .from('testimonials')
      .update({ sort_order: swapWith.sort_order })
      .eq('id', current.id)

    await supabase
      .from('testimonials')
      .update({ sort_order: current.sort_order })
      .eq('id', swapWith.id)

    fetchTestimonials()
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setEditing(null)
    fetchTestimonials()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[var(--color-ink)]">
            Testimonials
          </h1>
          <p className="text-[var(--color-muted)] text-sm mt-1">
            Manage client stories shown on the public site
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null)
            setShowForm(true)
          }}
          className="btn-expensive-primary flex items-center gap-2 text-xs"
        >
          <Plus size={16} />
          Add Testimonial
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
          {error}
        </div>
      )}

      {showForm && (
        <div className="mb-10">
          <TestimonialForm
            testimonial={editing}
            onSuccess={handleFormSuccess}
            onCancel={() => {
              setShowForm(false)
              setEditing(null)
            }}
          />
        </div>
      )}

      {loading ? (
        <p className="text-[var(--color-muted)]">Loading testimonials...</p>
      ) : testimonials.length === 0 ? (
        <div className="bg-white rounded-2xl border border-black/5 p-12 text-center">
          <p className="text-[var(--color-muted)] mb-4">
            No testimonials yet.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-expensive-primary text-xs"
          >
            Add your first testimonial
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-black/5 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[var(--color-cream)] text-sm text-[var(--color-muted)]">
              <tr>
                <th className="px-6 py-4 font-medium">Photo</th>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">
                  Designation
                </th>
                <th className="px-6 py-4 font-medium">Order</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {testimonials.map((t, index) => (
                <tr key={t.id} className="hover:bg-[var(--color-cream)]/50">
                  <td className="px-6 py-4">
                    <img
                      src={t.image_url}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium text-[var(--color-ink)]">
                    {t.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--color-muted)] hidden md:table-cell">
                    {t.designation}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleReorder(t.id, 'up')}
                        disabled={index === 0}
                        className="p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] disabled:opacity-30"
                      >
                        <ArrowUp size={16} />
                      </button>
                      <button
                        onClick={() => handleReorder(t.id, 'down')}
                        disabled={index === testimonials.length - 1}
                        className="p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] disabled:opacity-30"
                      >
                        <ArrowDown size={16} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditing(t)
                          setShowForm(true)
                        }}
                        className="p-2 text-[var(--color-muted)] hover:text-[var(--color-navy)]"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="p-2 text-[var(--color-muted)] hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
