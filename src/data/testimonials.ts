export interface Testimonial {
  id: number
  name: string
  designation: string
  quote: string
  image: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ama Mensah',
    designation: 'Private Journey · Morocco',
    quote:
      'Every detail felt intentional. From the riad in Marrakech to the quiet desert camp, the experience was seamless and deeply personal. We felt looked after without ever feeling managed.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop&crop=faces',
  },
  {
    id: 2,
    name: 'Kwame Boateng',
    designation: 'Family Escape · Zanzibar',
    quote:
      'They understood exactly what we needed — time together, beautiful places, and zero stress. The children still talk about the spice farm and the private beach dinners.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=faces',
  },
  {
    id: 3,
    name: 'Sofia Alvarez',
    designation: 'Solo Retreat · Portugal',
    quote:
      'I arrived exhausted and left restored. The itinerary gave me space to breathe while still offering moments of discovery. Exceptional taste and genuine care.',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop&crop=faces',
  },
  {
    id: 4,
    name: 'David & Elena Okoro',
    designation: 'Anniversary · Cape Town',
    quote:
      'Our tenth anniversary could not have been more perfect. The private vineyard lunch and the suite overlooking the water felt like they were made just for us.',
    image:
      'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=600&h=800&fit=crop&crop=faces',
  },
]
