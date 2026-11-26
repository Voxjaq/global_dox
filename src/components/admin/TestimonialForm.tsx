import { useState } from 'react'
import type { FormEvent,  ChangeEvent } from 'react'
import { supabase } from '../../lib/supabase'
import type { Testimonial } from '../../types/testimonial'

interface Props {
  testimonial?: Testimonial | null
  onSuccess: () => void
  onCancel: () => void
}

export default function TestimonialForm({ testimonial, onSuccess, onCancel }: Props) {
  const [name, setName] = useState(testimonial?.name || '')
  const [designation, setDesignation] = useState(testimonial?.designation || '')
  const [quote, setQuote] = useState(testimonial?.quote || '')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState(testimonial?.image_url || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const uploadImage = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('testimonials')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      throw uploadError
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('testimonials').getPublicUrl(filePath)

    return publicUrl
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      let imageUrl = testimonial?.image_url || ''

      if (imageFile) {
        const uploaded = await uploadImage(imageFile)
        if (!uploaded) throw new Error('Image upload failed')
        imageUrl = uploaded
      }

      if (!imageUrl) {
        throw new Error('Please upload an image')
      }

      if (testimonial) {
        // Update
        const { error } = await supabase
          .from('testimonials')
          .update({
            name,
            designation,
            quote,
            image_url: imageUrl,
            updated_at: new Date().toISOString(),
          })
          .eq('id', testimonial.id)

        if (error) throw error
      } else {
        // Create – get next sort_order
        const { data: existing } = await supabase
          .from('testimonials')
          .select('sort_order')
          .order('sort_order', { ascending: false })
          .limit(1)

        const nextOrder = existing && existing.length > 0 ? existing[0].sort_order + 1 : 1

        const { error } = await supabase.from('testimonials').insert({
          name,
          designation,
          quote,
          image_url: imageUrl,
          sort_order: nextOrder,
          is_published: true,
        })

        if (error) throw error
      }

      onSuccess()
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-8">
      <h2 className="font-serif text-xl text-[var(--color-ink)] mb-6">
        {testimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-[var(--color-muted)] mb-2">
              Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
              placeholder="Client name"
            />
          </div>

          <div>
            <label className="block text-sm text-[var(--color-muted)] mb-2">
              Designation / Trip *
            </label>
            <input
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20"
              placeholder="e.g. Private Journey · Morocco"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-[var(--color-muted)] mb-2">
            Quote *
          </label>
          <textarea
            required
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-black/10 bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]/20 resize-none"
            placeholder="The testimonial text..."
          />
        </div>

        <div>
          <label className="block text-sm text-[var(--color-muted)] mb-2">
            Photo {testimonial ? '(leave empty to keep current)' : '*'}
          </label>
          <div className="flex items-start gap-6">
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-24 h-24 rounded-xl object-cover border border-black/10"
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm text-[var(--color-muted)]"
            />
          </div>
        </div>

        <div className="flex gap-4 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="btn-expensive-primary disabled:opacity-60"
          >
            {loading ? 'Saving...' : testimonial ? 'Update' : 'Create'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn-expensive-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
