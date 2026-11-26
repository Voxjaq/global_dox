export interface Testimonial {
  id: string
  name: string
  designation: string
  quote: string
  image_url: string
  sort_order: number
  is_published: boolean
  created_at?: string
  updated_at?: string
}

export type TestimonialInsert = Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>
export type TestimonialUpdate = Partial<TestimonialInsert>
