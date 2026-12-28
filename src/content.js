const phone = '+91 91400 85637'
const number = phone.replace(/\D/g, '')
const email = 'ashutoshdecorations@gmail.com'

export const CONTACT = {
  phone,
  email,
  call: 'tel:+' + number,
  whatsapp: 'https://wa.me/' + number,
  emailLink: 'mailto:' + email,
}

// Only the portable HTML build contains an embedded copy of the photos.
const embedded = typeof document === 'undefined' ? null : document.getElementById('embedded-photos')
const photos = embedded ? JSON.parse(embedded.textContent) : {}
export const photo = id => photos[id] ?? './assets/' + id + '.webp'

export const events = [
  'Wedding',
  'Haldi or mehendi',
  'Engagement or reception',
  'Multiple ceremonies',
  'Other celebration',
]

export const services = [
  {
    image: 'haldi',
    alt: 'Yellow haldi seating with marigold strings and brass bowls',
    heading: 'Haldi & Mehendi',
    description: 'Marigold curtains, flower swings, bright cushions and shaded seating for a daytime gathering.',
    label: 'Enquire about pre-wedding décor',
    event: 'Haldi or mehendi',
  },
  {
    image: 'aisle',
    alt: 'Blush fabric falling from a four-pillar floral mandap',
    heading: 'Wedding Décor',
    description: 'Floral entrances, petal aisles and a mandap with space for your family and the rituals you follow.',
    label: 'Enquire about a wedding',
    event: 'Wedding',
  },
  {
    image: 'stage',
    alt: 'Ivory reception stage under roses and chandeliers',
    heading: 'Engagements & Receptions',
    description: 'Layered drapes, stage flowers and warm lighting for portraits, dinner and an evening together.',
    label: 'Enquire about a stage',
    event: 'Engagement or reception',
  },
]

export const looks = [
  { image: 'evening', title: 'Dinner under the lights', alt: 'An outdoor dinner table under a canopy of fairy lights', event: 'Engagement or reception' },
  { image: 'swing', title: 'A swing framed in roses', alt: 'A garden swing wrapped in pink roses under hanging parasols', event: 'Haldi or mehendi' },
  { image: 'aisle', title: 'The blush garden mandap', alt: 'Blush drapes and a pink petal aisle leading to a floral mandap', event: 'Wedding' },
  { image: 'haldi', title: 'Marigold mornings', alt: 'Yellow haldi seating surrounded by marigold garlands and brass bowls', event: 'Haldi or mehendi' },
  { image: 'stage', title: 'Roses and chandeliers', alt: 'An ivory reception stage framed by rose garlands and chandeliers', event: 'Engagement or reception' },
  { image: 'garden', title: 'The garden arch', alt: 'A couple walking through a pink floral arch', event: 'Wedding' },
  { image: 'roses', title: 'A candlelit table', alt: 'Rose centrepieces in the glow of tall glass candle holders', event: 'Engagement or reception' },
]

