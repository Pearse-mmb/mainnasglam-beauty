import { useEffect, useState, type ReactNode } from 'react'

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'contact' | 'booking'

interface BookingProps {
  onNavigate: (page: Page) => void
}

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

// International format, no "+", spaces or dashes.
const WHATSAPP_NUMBER = '447311304224'
const INSTAGRAM_URL = 'https://www.instagram.com/mainnasglam_beauty/'

// Fill these in with Fatima's verified details. While any field is empty,
// customers are told she will send her account details on WhatsApp instead.
const BANK = {
  bank: '',
  accountName: '',
  sortCode: '',
  accountNumber: '',
}
const bankReady = Object.values(BANK).every((value) => value.trim() !== '')

/* ------------------------------------------------------------------ */
/* Data (prices copied from Services.tsx — keep the two in sync, or    */
/* move this list to a shared file later)                              */
/* ------------------------------------------------------------------ */

type CategoryId = 'studio' | 'home' | 'brows' | 'lashes' | 'braids' | 'men' | 'lessons'

type Option = { label: string; price: number }

type Service = {
  id: string
  title: string
  category: CategoryId
  price: number | null
  from?: boolean
  options?: Option[]
  notes?: string[]
  event?: boolean // asks for event / shoot details
  people?: boolean // asks how many people need makeup
  quote?: boolean // final price agreed with Fatima first
  group?: boolean // asks for group size
}

const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'studio', label: 'Makeup at the studio', blurb: 'You come to Fatima.' },
  { id: 'home', label: 'Makeup at your place', blurb: 'Fatima comes to you. Transport is extra and confirmed before payment.' },
  { id: 'brows', label: 'Brows', blurb: '' },
  { id: 'lashes', label: 'Lashes', blurb: '' },
  { id: 'braids', label: 'Braids & hair', blurb: 'Hair extensions are not included in the price.' },
  { id: 'men', label: 'Men’s hair', blurb: 'Hair extensions are not included in the price.' },
  { id: 'lessons', label: 'Lessons', blurb: 'Prices are agreed with Fatima.' },
]

const services: Service[] = [
  // Studio makeup
  { id: 'soft-full', title: 'Soft / Full Glam', category: 'studio', price: 70 },
  { id: 'guest-glam', title: 'Bridesmaids & Wedding Guest Glam', category: 'studio', price: 100, event: true, people: true },
  { id: 'birthday', title: 'Birthday / Graduation Makeup', category: 'studio', price: 80 },
 { id: 'bridal-studio', title: 'Bridal Makeup', category: 'studio', price: 200, event: true, people: true, quote: true },
  // Home service makeup
  { id: 'soft-full-home', title: 'Soft / Full Glam — Home Service', category: 'home', price: 130 },
  { id: 'birthday-home', title: 'Birthday / Graduation Makeup', category: 'home', price: 100 },
  { id: 'photoshoot', title: 'Photoshoot Makeup', category: 'home', price: 150, event: true },
  { id: 'bridal', title: 'Bridal Makeup', category: 'home', price: 200, event: true, people: true, quote: true },
  { id: 'bridesmaids-home', title: 'Bridesmaids Makeup', category: 'home', price: 150, event: true, people: true, quote: true },
  { id: 'touch-up', title: 'Touch-Up (per 30 minutes)', category: 'home', price: 50 },

  // Brows
  { id: 'ombre', title: 'Ombré Brows', category: 'brows', price: 100 },
  { id: 'combo', title: 'Combination Brows', category: 'brows', price: 100 },

  // Lashes
  { id: 'classic', title: 'Classic Lash Set', category: 'lashes', price: 50 },
  { id: 'hybrid', title: 'Hybrid Lash Set', category: 'lashes', price: 50 },
  { id: 'volume', title: 'Volume Lash Set', category: 'lashes', price: 80 },
  { id: 'cluster', title: 'Cluster Lash Set', category: 'lashes', price: 40 },

  // Braids & hair
  {
    id: 'medium-knotless', title: 'Medium Knotless Braids', category: 'braids', price: null,
    options: [
      { label: 'Shoulder length', price: 80 },
      { label: 'Mid-back length', price: 100 },
      { label: 'Waist length', price: 130 },
      { label: 'Bum length', price: 150 },
    ],
  },
  {
    id: 'large-knotless', title: 'Large Knotless Braids', category: 'braids', price: null,
    options: [
      { label: 'Shoulder length', price: 60 },
      { label: 'Mid-back length', price: 80 },
      { label: 'Waist length', price: 100 },
      { label: 'Bum length', price: 120 },
    ],
  },
{
  id: 'smedium-knotless', title: 'Smedium Knotless Braids', category: 'braids', price: null,
  options: [
    { label: 'Mid-back length', price: 120 },
    { label: 'Bum length', price: 150 },
  ],
},
{
  id: 'faux-locs', title: 'Faux Locs', category: 'braids', price: null,
  options: [
    { label: 'Medium size', price: 80 },
    { label: 'Small size', price: 100 },
  ],
},

{
  id: 'boho',
  title: 'Boho Braids',
  category: 'braids',
  price: null,
  options: [
    { label: 'Medium shoulder length', price: 100 },
    { label: 'Smedium shoulder length', price: 130 },
    { label: 'Medium mid-back length', price: 130 },
    { label: 'Small mid-back length', price: 200 },
    { label: 'Smedium mid-back length', price: 150 },
    { label: 'Smedium bum length', price: 180 },
    { label: 'Medium bum length', price: 150 },
    { label: 'Small bum length', price: 200 },
  ],
},

 {
  id: 'french-curls',
  title: 'Boho French Curls',
  category: 'braids',
  price: null,
  options: [
    { label: 'Small — shoulder length', price: 180 },
    { label: 'Smedium — shoulder length', price: 130 },
    { label: 'Layered — small size', price: 180 },
    { label: 'Layered — medium size', price: 130 },
    { label: 'Medium — waist length', price: 130 },
    { label: 'Medium — mid-back length', price: 110 },
    { label: 'Medium — shoulder length', price: 80 },
  ],
},
  {
    id: 'crochet-medium', title: 'Medium Crochet Miracle Knots', category: 'braids', price: 100,
    notes: ['Human or synthetic hair crochet.', 'About 200g–300g of hair is needed.'],
  },
  {
    id: 'crochet-small', title: 'Small Crochet Miracle Knots', category: 'braids', price: 150,
    notes: ['Human or synthetic hair crochet.', 'About 400g–600g of hair is needed.'],
  },
  { id: 'one-side', title: 'One Side Cornrows', category: 'braids', price: 100, notes: ['Standard length: mid-back.'] },
  {
    id: 'cornrows-cauc', title: 'Cornrows on Caucasian Hair', category: 'braids', price: 50, from: true,
    notes: ['Standard size: medium (10–14 lines).', 'Extra-small cornrows cost an extra £10–£25 depending on size.'],
  },
  {
    id: 'underwig', title: 'Underwig Cornrows (Afro Hair)', category: 'braids', price: 35, from: true,
    notes: ['Standard size: 10–14 lines.', 'Smaller cornrows cost an extra £10–£25 depending on size.'],
  },
  {
    id: 'stitch-ext', title: 'Stitch Cornrows with Extensions', category: 'braids', price: null,
    options: [
      { label: 'Standard mid-back length', price: 80 },
      { label: 'Extra length (+£30)', price: 110 },
    ],
    notes: ['Standard size: 8–10 lines.', 'Extensions are not included.'],
  },
  {
    id: 'shuku', title: 'Ponytail Cornrows (Shuku)', category: 'braids', price: null,
    options: [
      { label: 'Mid-back length (standard)', price: 80 },
      { label: 'Waist length (+£20)', price: 100 },
      { label: 'Bum length (+£40)', price: 120 },
    ],
    notes: ['Standard size: medium (16–20 lines).', 'Extensions are not included.'],
  },
  {
    id: 'straight-ext', title: 'Straight Cornrows with Extensions', category: 'braids', price: null, quote: true,
    notes: ['Standard length: mid-back. Standard size: 15–20 lines.', 'Extensions are not included.', 'Extra length costs £20–£40 depending on length.'],
  },
  { id: 'jayda', title: 'Jayda Wayda Braids', category: 'braids', price: null, quote: true },
  { id: 'kinky', title: 'Kinky Twist (with Extensions)', category: 'braids', price: 100 },
  { id: 'natural-twist', title: 'Natural Twist', category: 'braids', price: 60 },
  { id: 'gel-ponytail', title: 'Gel Ponytail', category: 'braids', price: 60 },

  // Men's hair
  { id: 'dutch-2', title: '2 Dutch Braids', category: 'men', price: 40 },
  { id: 'single-braids', title: 'Medium Single Braids (Shoulder Length)', category: 'men', price: 60 },
  { id: 'barrel-4', title: '4 Barrel Twist', category: 'men', price: 60 },
  { id: 'barrel-6', title: '6 Barrel Twist', category: 'men', price: 80 },
  {
    id: 'stitch-men', title: 'Stitch Cornrow', category: 'men', price: 50, from: true,
    notes: ['Standard size: 6 stitches.', 'Complicated styles cost an extra £20.', '8–10 stitches cost an extra £30.'],
  },
  {
    id: 'invisible', title: 'Invisible Twist', category: 'men', price: null,
    options: [
      { label: 'Medium size (standard)', price: 60 },
      { label: 'Small size (+£20)', price: 80 },
    ],
  },

  // Lessons
  { id: 'lesson-self', title: 'Self Makeup Lesson', category: 'lessons', price: null, quote: true },
  { id: 'lesson-beginner', title: 'Beginner Makeup Lesson', category: 'lessons', price: null, quote: true },
  { id: 'lesson-group', title: 'Group Makeup Training', category: 'lessons', price: null, quote: true, group: true },
  { id: 'lesson-braiding', title: 'One-on-One Braiding Training', category: 'lessons', price: null, quote: true },
]

const policy: { title: string; intro?: string; items: string[] }[] = [
  {
    title: 'Deposit',
    items: [
      'A 50% non-refundable deposit secures your appointment.',
      'The deposit is deducted from the total cost.',
      'Pay the balance by cash or bank transfer on the day.',
    ],
  },
  {
    title: 'All appointments',
    items: [
      'Avoid booking other commitments close to your appointment — services can run longer than expected.',
      'No plus-ones, except a client under 10 years old with a parent or carer.',
      'Bringing your own extensions? Use pre-stretched packs, or drop them off at least 24 hours before.',
    ],
  },
  {
    title: 'Microblading & lash extensions',
    intro: 'Do not book these services if any of these apply to you:',
    items: [
      'Pregnant or breastfeeding',
      'History of severe keloids',
      'Taking blood thinners',
      'Uncontrolled diabetes',
      'History of severe allergic reactions',
      'Perfectly defined natural brows',
      'Significant immune problems',
      'Botox around the brows recently',
      'Bleeding or clotting problems',
    ],
  },
  {
    title: 'Cancelling & rescheduling',
    items: [
      'If you cancel, your 50% deposit is forfeited.',
      'You can reschedule once with at least 48 hours’ notice.',
    ],
  },
  {
    title: 'Lateness',
    items: [
      'A 10-minute grace period applies.',
      '11–20 minutes late: £15 fee.',
      '21–30 minutes late: £30 fee.',
      'More than 30 minutes late: the appointment is cancelled, the deposit is forfeited, and a new booking needs a new deposit.',
    ],
  },
  {
    title: 'Hair appointments',
    intro: 'Your hair must be:',
    items: [
      'Freshly washed',
      'Properly detangled',
      'Blow-dried',
      'Completely free of oils and products',
      'At least 4 inches long (shorter hair may mean cancellation — confirm your length before booking)',
    ],
  },
  {
    title: 'Face preparation',
    items: ['For microblading, lashes or makeup, arrive with a freshly washed face and no makeup or face lotion.'],
  },
  {
    title: 'Photos & social media',
    items: [
      'Photos or videos of your work may be used for promotion. Tell Fatima if you don’t want to be featured.',
      'Please tag Mainnasglam_Beauty when you share your look.',
    ],
  },
]

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
]

const BLOW_DRY = 10
const CURLY_ENDS = 15

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const money = (amount: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 2,
  }).format(amount)

function getLocalDate() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

function formatDate(date: string) {
  if (!date) return 'Not selected'
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function priceLabel(s: Service) {
  if (s.options) return `From ${money(Math.min(...s.options.map((o) => o.price)))}`
  if (s.price === null) return 'Enquire'
  return s.from ? `From ${money(s.price)}` : money(s.price)
}

const initialForm = {
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  address: '',
  eventType: '',
  venue: '',
  readyTime: '',
  people: '1',
  goals: '',
  groupSize: '',
  allergies: '',
  consent: 'No',
  requests: '',
}
type Form = typeof initialForm

const inputCls =
  'w-full border border-[#D8D0C4] bg-white px-4 py-3 text-sm text-[#1C1915] outline-none focus:border-[#8C5E3A]'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[#1C1915]">{label}</span>
      {children}
    </label>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Booking({ onNavigate }: BookingProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [cat, setCat] = useState<CategoryId>('studio')
  const [serviceId, setServiceId] = useState('')
  const [optionLabel, setOptionLabel] = useState('')
  const [blowDry, setBlowDry] = useState(false)
  const [curlyEnds, setCurlyEnds] = useState(false)
  const [f, setF] = useState<Form>(initialForm)
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step, sent])

  const set = (key: keyof Form, value: string) => {
    setF((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const selected = services.find((s) => s.id === serviceId)
  const isHair = selected?.category === 'braids' || selected?.category === 'men'
  const isHome = selected?.category === 'home'
  const isLesson = selected?.category === 'lessons'
  const showSensitivities = ['studio', 'home', 'brows', 'lashes'].includes(selected?.category ?? '')

  const basePrice = selected
    ? selected.options
      ? selected.options.find((o) => o.label === optionLabel)?.price ?? null
      : selected.price
    : null
  const addOns = isHair ? (blowDry ? BLOW_DRY : 0) + (curlyEnds ? CURLY_ENDS : 0) : 0
  const total = basePrice === null ? null : basePrice + addOns
  const deposit = total === null ? null : total / 2
  const needsQuote = total === null || Boolean(selected?.quote)

  const chooseService = (s: Service) => {
    setServiceId(s.id)
    setOptionLabel(s.options?.[0]?.label ?? '')
    setBlowDry(false)
    setCurlyEnds(false)
    setError('')
  }

  const validate = () => {
    if (!selected) return 'Choose a service to continue.'
    if (!f.date) return 'Choose your preferred date.'
    if (f.date < getLocalDate()) return 'Choose today or a future date.'
    if (!f.time) return 'Choose your preferred time.'
    if (!f.name.trim()) return 'Enter your full name.'
    if (f.phone.replace(/\D/g, '').length < 10) return 'Enter a phone number with country code, for example +44 7…'
    if (isHome && !f.address.trim()) return 'Enter the address or area for your appointment.'
    if (selected.event && (!f.eventType.trim() || !f.readyTime)) return 'Fill in the event type and the time you need to be ready.'
    if (selected.event && !isHome && !f.venue.trim()) return 'Enter the event or venue location.'
    if (isLesson && (!f.email.trim() || !f.goals.trim())) return 'Enter your email and what you would like to learn.'
    if (selected.group && !f.groupSize) return 'Choose your expected group size.'
    return ''
  }

  const toStep3 = () => {
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }
    setError('')
    setAccepted(false)
    setStep(3)
  }

  const sendToWhatsApp = () => {
    if (!selected || !accepted) return

    const priceBlock =
      total === null
        ? 'Price: please confirm the final quote with me before payment.'
        : [
            `Service total: ${money(total)}${selected.quote ? ' (to be confirmed)' : ''}`,
            `50% deposit: ${money(deposit ?? 0)}`,
            `Balance on the day: ${money((total ?? 0) - (deposit ?? 0))}`,
          ].join('\n')

    const lines = [
      'Hello Fatima! I would like to book with Mainnasglam Beauty.',
      '',
      'BOOKING',
      `Service: ${selected.title}`,
      optionLabel && `Option: ${optionLabel}`,
      isHair && `Blow drying: ${blowDry ? `Yes (+£${BLOW_DRY})` : 'No'}`,
      isHair && `Curly ends: ${curlyEnds ? `Yes (+£${CURLY_ENDS})` : 'No'}`,
      `Date: ${formatDate(f.date)}`,
      `Time: ${f.time}`,
      isHome && `Address / area: ${f.address.trim()}`,
      isHome && 'Transport fee: additional, to be confirmed before payment.',
      '',
      'CLIENT',
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      f.email.trim() && `Email: ${f.email.trim()}`,
      '',
      'PRICE',
      priceBlock,
      selected.event && '',
      selected.event && 'EVENT',
      selected.event && `Event type: ${f.eventType.trim()}`,
      selected.event && `Location: ${isHome ? f.address.trim() : f.venue.trim()}`,
      selected.event && `Ready by: ${f.readyTime}`,
      selected.people && `People needing makeup: ${f.people}`,
      isLesson && '',
      isLesson && `Learning goals: ${f.goals.trim()}`,
      selected.group && `Group size: ${f.groupSize}`,
      '',
      f.allergies.trim() && `Skin / product sensitivities: ${f.allergies.trim()}`,
      `Photo/video consent: ${f.consent}`,
      `Requests: ${f.requests.trim() || 'None'}`,
      '',
      'I have read and agreed to the booking policy.',
      bankReady
        ? 'I will attach my deposit receipt in this chat. Please confirm my appointment.'
        : 'Please confirm availability and send your payment details.',
    ]
      .filter((line): line is string => typeof line === 'string')
      .join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
  }

  const reset = () => {
    setF(initialForm)
    setServiceId('')
    setOptionLabel('')
    setBlowDry(false)
    setCurlyEnds(false)
    setAccepted(false)
    setError('')
    setSent(false)
    setStep(1)
  }

  const activeCat = categories.find((c) => c.id === cat)!
  const visible = services.filter((s) => s.category === cat)

  /* ---------------------------- Sent screen ---------------------------- */
  if (sent) {
    return (
      <main className="bg-[#FAF8F4] pt-20">
        <section className="mx-auto max-w-xl px-6 py-24 text-center">
          <h1 className="mb-4 font-display text-3xl font-medium text-[#1C1915] md:text-4xl">
            Your request is ready in WhatsApp
          </h1>
          <p className="mb-8 leading-relaxed text-[#4A4540]">
            Check the message and press Send. Your appointment is only confirmed once Fatima replies.
            {bankReady && ' Attach your deposit receipt in the chat.'}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="border border-[#D8D0C4] px-7 py-3 text-sm font-medium text-[#1C1915] hover:border-[#8C5E3A]"
              style={{ borderRadius: 'var(--radius)' }}
            >
              Book another service
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="bg-[#1C1915] px-7 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#8C5E3A]"
              style={{ borderRadius: 'var(--radius)' }}
            >
              Back to home
            </button>
          </div>
        </section>
      </main>
    )
  }

  /* ------------------------------ Main flow ----------------------------- */
  return (
    <main className={`bg-[#FAF8F4] pt-20 ${step === 1 && selected ? 'pb-28' : 'pb-16'}`}>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <header className="pb-6 pt-10 md:pt-14">
          <h1 className="font-display text-4xl font-medium leading-tight text-[#1C1915] md:text-5xl">
            Book your appointment
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4540]">
            Choose a service, pick a date, then send your request to Fatima on WhatsApp.
          </p>

          <ol className="mt-6 flex items-center gap-2 text-xs text-[#7A726A]" aria-label="Booking steps">
            {['Service', 'Your details', 'Policy & send'].map((label, i) => {
              const n = i + 1
              const state = step === n ? 'current' : step > n ? 'done' : 'todo'
              return (
                <li key={label} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={state !== 'done'}
                    onClick={() => setStep(n as 1 | 2 | 3)}
                    aria-current={state === 'current' ? 'step' : undefined}
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                      state === 'current'
                        ? 'bg-[#1C1915] text-[#FAF8F4]'
                        : state === 'done'
                          ? 'bg-[#8C5E3A] text-[#FAF8F4]'
                          : 'bg-[#E6E0D6] text-[#9A928A]'
                    }`}
                  >
                    {state === 'done' ? '✓' : n}
                  </button>
                  <span className={state === 'current' ? 'font-medium text-[#1C1915]' : ''}>{label}</span>
                  {n < 3 && <span className="mx-1 text-[#D8D0C4]">—</span>}
                </li>
              )
            })}
          </ol>
        </header>

        {error && (
          <div role="alert" className="mb-6 border border-[#C8956C] bg-[#F3EFE8] p-4 text-sm text-[#1C1915]">
            {error}
          </div>
        )}

        {/* ------------------------- Step 1: service ------------------------- */}
        {step === 1 && (
          <section>
            <div className="-mx-5 mb-6 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Service categories">
              <div className="flex w-max gap-2">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={cat === c.id}
                    onClick={() => setCat(c.id)}
                    className={`whitespace-nowrap border px-4 py-2 text-sm transition-colors ${
                      cat === c.id
                        ? 'border-[#1C1915] bg-[#1C1915] text-[#FAF8F4]'
                        : 'border-[#D8D0C4] bg-white text-[#4A4540] hover:border-[#8C5E3A]'
                    }`}
                    style={{ borderRadius: 'var(--radius)' }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {activeCat.blurb && <p className="mb-4 text-sm text-[#7A726A]">{activeCat.blurb}</p>}

            <div className="divide-y divide-[#D8D0C4] border border-[#D8D0C4] bg-white">
              {visible.map((s) => {
                const active = s.id === serviceId
                return (
                  <div key={s.id} className={active ? 'bg-[#F3EFE8]' : ''}>
                    <button
                      type="button"
                      onClick={() => chooseService(s)}
                      aria-pressed={active}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left hover:bg-[#FAF8F4]"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-4 w-4 shrink-0 rounded-full border ${
                            active ? 'border-[#8C5E3A] bg-[#8C5E3A]' : 'border-[#D8D0C4]'
                          }`}
                        />
                        <span className="text-sm font-medium text-[#1C1915]">{s.title}</span>
                      </span>
                      <span className="whitespace-nowrap text-sm font-medium text-[#8C5E3A]">{priceLabel(s)}</span>
                    </button>

                    {active && (s.options || s.notes || isHair) && (
                      <div className="space-y-4 px-4 pb-5 pl-11">
                     {s.options && (
  <fieldset>
    <legend className="mb-2 text-xs font-medium text-[#1C1915]">Available services</legend>
    <div className="grid gap-2">
      {s.options.map((o) => (
        <label
          key={o.label}
          className={`flex cursor-pointer items-start justify-between gap-3 border bg-white px-3 py-3 text-sm ${
            optionLabel === o.label ? 'border-[#8C5E3A]' : 'border-[#D8D0C4]'
          }`}
        >
          <span className="flex items-start gap-2">
            <input
              type="radio"
              name="option"
              checked={optionLabel === o.label}
              onChange={() => setOptionLabel(o.label)}
              className="mt-1 accent-[#8C5E3A]"
            />
            <span>
              <span className="block font-medium text-[#1C1915]">{o.label}</span>
              {isHair && (
                <span className="block text-xs text-[#7A726A]">
                  Hair extensions not included in price
                </span>
              )}
            </span>
          </span>
          <span className="whitespace-nowrap font-medium text-[#8C5E3A]">{money(o.price)}</span>
        </label>
      ))}
    </div>
  </fieldset>
)}
                      

                        {s.notes && (
                          <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#4A4540]">
                            {s.notes.map((n) => (
                              <li key={n}>{n}</li>
                            ))}
                          </ul>
                        )}

                        {isHair && (
                          <div className="grid gap-2 sm:grid-cols-2">
                            <label className="flex cursor-pointer items-center gap-2 border border-[#D8D0C4] bg-white px-3 py-2.5 text-sm">
                              <input type="checkbox" checked={blowDry} onChange={(e) => setBlowDry(e.target.checked)} className="accent-[#8C5E3A]" />
                              Blow drying (+£{BLOW_DRY})
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 border border-[#D8D0C4] bg-white px-3 py-2.5 text-sm">
                              <input type="checkbox" checked={curlyEnds} onChange={(e) => setCurlyEnds(e.target.checked)} className="accent-[#8C5E3A]" />
                              Curly ends (+£{CURLY_ENDS})
                            </label>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#7A726A]">
              Prices marked “Enquire” or “From” are confirmed with Fatima before you pay. Home-service transport is extra.
            </p>

            {selected && (
              <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D8D0C4] bg-[#FAF8F4] px-5 py-3">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#1C1915]">{selected.title}</p>
                    <p className="text-xs text-[#8C5E3A]">
                      {total === null ? 'Price on enquiry' : money(total)}
                      {optionLabel && ` · ${optionLabel}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setError('')
                      setStep(2)
                    }}
                    className="whitespace-nowrap bg-[#1C1915] px-7 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#8C5E3A]"
                    style={{ borderRadius: 'var(--radius)' }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ------------------------ Step 2: details ------------------------- */}
        {step === 2 && selected && (
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-3 border border-[#D8D0C4] bg-white p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#1C1915]">{selected.title}</p>
                <p className="text-xs text-[#7A726A]">
                  {optionLabel && `${optionLabel} · `}
                  {total === null ? 'Price on enquiry' : money(total)}
                </p>
              </div>
              <button type="button" onClick={() => setStep(1)} className="shrink-0 text-xs font-medium text-[#8C5E3A] underline underline-offset-4">
                Change
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Preferred date *">
                <input type="date" min={getLocalDate()} value={f.date} onChange={(e) => set('date', e.target.value)} className={inputCls} />
              </Field>
              <Field label="Preferred time *">
                <select value={f.time} onChange={(e) => set('time', e.target.value)} className={inputCls}>
                  <option value="">Select a time</option>
                  {timeSlots.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name *">
                <input value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Your full name" className={inputCls} />
              </Field>
              <Field label="Phone / WhatsApp *">
                <input type="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" placeholder="+44 7…" className={inputCls} />
              </Field>
            </div>

            {isLesson && (
              <>
                <Field label="Email *">
                  <input type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" placeholder="you@example.com" className={inputCls} />
                </Field>
                <Field label="What would you like to learn? *">
                  <textarea rows={3} value={f.goals} onChange={(e) => set('goals', e.target.value)} placeholder="Skills or techniques you want to focus on" className={`${inputCls} resize-y`} />
                </Field>
                {selected.group && (
                  <Field label="Expected group size *">
                    <select value={f.groupSize} onChange={(e) => set('groupSize', e.target.value)} className={inputCls}>
                      <option value="">Select group size</option>
                      {['2–5 people', '6–10 people', '11–15 people', '16+ people'].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                )}
              </>
            )}

            {isHome && (
              <Field label="Appointment address or area *">
                <input value={f.address} onChange={(e) => set('address', e.target.value)} placeholder="Address, area or venue" className={inputCls} />
              </Field>
            )}

            {selected.event && (
              <div className="space-y-5 border-t border-[#D8D0C4] pt-6">
                <p className="text-sm font-medium text-[#8C5E3A]">Event details</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Event or shoot type *">
                    <input value={f.eventType} onChange={(e) => set('eventType', e.target.value)} placeholder="Wedding, birthday, branding shoot…" className={inputCls} />
                  </Field>
                  <Field label="Time you need to be ready *">
                    <input type="time" value={f.readyTime} onChange={(e) => set('readyTime', e.target.value)} className={inputCls} />
                  </Field>
                  {!isHome && (
                    <Field label="Event or venue location *">
                      <input value={f.venue} onChange={(e) => set('venue', e.target.value)} placeholder="Venue or area" className={inputCls} />
                    </Field>
                  )}
                  {selected.people && (
                    <Field label="People needing makeup">
                      <select value={f.people} onChange={(e) => set('people', e.target.value)} className={inputCls}>
                        {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                      </select>
                    </Field>
                  )}
                </div>
              </div>
            )}

            {showSensitivities && (
              <Field label="Skin or product sensitivities (optional)">
                <textarea rows={2} value={f.allergies} onChange={(e) => set('allergies', e.target.value)} placeholder="Anything Fatima should know" className={`${inputCls} resize-y`} />
              </Field>
            )}

            <Field label="Photo / video consent for promotion">
              <select value={f.consent} onChange={(e) => set('consent', e.target.value)} className={inputCls}>
                <option value="No">No, I do not consent</option>
                <option value="Yes">Yes, I consent</option>
              </select>
            </Field>

            <Field label="Other requests (optional)">
              <textarea rows={3} value={f.requests} onChange={(e) => set('requests', e.target.value)} placeholder="Anything else Fatima should know" className={`${inputCls} resize-y`} />
            </Field>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setStep(1)} className="border border-[#D8D0C4] px-6 py-3 text-sm text-[#4A4540] hover:border-[#8C5E3A]" style={{ borderRadius: 'var(--radius)' }}>
                Back
              </button>
              <button type="button" onClick={toStep3} className="flex-1 bg-[#1C1915] px-8 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#8C5E3A] sm:flex-none" style={{ borderRadius: 'var(--radius)' }}>
                Continue to policy
              </button>
            </div>
          </section>
        )}

        {/* ---------------------- Step 3: policy & send --------------------- */}
        {step === 3 && selected && (
          <section className="space-y-6">
            <div className="border border-[#D8D0C4] bg-white p-5">
              <h2 className="mb-3 font-display text-xl font-medium text-[#1C1915]">Your booking</h2>
              <dl className="space-y-2 text-sm text-[#4A4540]">
                <div className="flex justify-between gap-4"><dt>Service</dt><dd className="text-right font-medium text-[#1C1915]">{selected.title}</dd></div>
                {optionLabel && <div className="flex justify-between gap-4"><dt>Option</dt><dd className="text-right">{optionLabel}</dd></div>}
                {addOns > 0 && <div className="flex justify-between gap-4"><dt>Add-ons</dt><dd className="text-right">+{money(addOns)}</dd></div>}
                <div className="flex justify-between gap-4"><dt>Date</dt><dd className="text-right">{formatDate(f.date)}, {f.time}</dd></div>
                <div className="flex justify-between gap-4 border-t border-[#E6DCD2] pt-2">
                  <dt>Total</dt>
                  <dd className="text-right font-medium text-[#1C1915]">
                    {total === null ? 'Quote needed' : `${money(total)}${selected.quote ? ' (to be confirmed)' : ''}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>50% deposit</dt>
                  <dd className="text-right font-medium text-[#8C5E3A]">{deposit === null ? 'Confirm with Fatima' : money(deposit)}</dd>
                </div>
              </dl>
              {isHome && <p className="mt-3 text-xs text-[#7A726A]">Transport is not included and will be confirmed before payment.</p>}
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl font-medium text-[#1C1915]">Booking policy</h2>
              {policy.map((section) => (
                <details key={section.title} className="group border border-[#D8D0C4] bg-white">
                  <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-[#1C1915] marker:content-none">
                    <span className="flex items-center justify-between">
                      {section.title}
                      <span className="text-[#8C5E3A] transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <div className="px-4 pb-4 text-sm leading-relaxed text-[#4A4540]">
                    {section.intro && <p className="mb-2">{section.intro}</p>}
                    <ul className="list-disc space-y-1.5 pl-5">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>

            <label className="flex cursor-pointer items-start gap-3 border border-[#8C5E3A]/40 bg-[#F5ECE4] p-4 text-sm leading-relaxed text-[#2B211B]">
              <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#8C5E3A]" />
              <span><strong>I have read and agree to the booking policy.</strong></span>
            </label>

            {accepted && (
              <div className="border border-[#D8D0C4] bg-white p-5 text-sm text-[#4A4540]">
                <h2 className="mb-3 font-display text-xl font-medium text-[#1C1915]">Payment</h2>
                {bankReady ? (
                  <>
                    <ol className="mb-4 list-decimal space-y-1.5 pl-5">
                      <li>{needsQuote ? 'Message Fatima first to agree the final price.' : 'Pay the 50% deposit to the account below.'}</li>
                      <li>Send your booking on WhatsApp and attach your transfer receipt.</li>
                    </ol>
                    <dl className="space-y-2">
                      <div className="flex justify-between gap-4"><dt>Bank</dt><dd className="text-right font-medium text-[#1C1915]">{BANK.bank}</dd></div>
                      <div className="flex justify-between gap-4"><dt>Account name</dt><dd className="text-right font-medium text-[#1C1915]">{BANK.accountName}</dd></div>
                      <div className="flex justify-between gap-4"><dt>Sort code</dt><dd className="text-right font-medium text-[#1C1915]">{BANK.sortCode}</dd></div>
                      <div className="flex justify-between gap-4"><dt>Account number</dt><dd className="text-right font-medium text-[#1C1915]">{BANK.accountNumber}</dd></div>
                    </dl>
                  </>
                ) : (
                  <p>
                    Send your request first. Fatima will confirm your slot and send her account details on WhatsApp. Please don’t
                    transfer any money until she does.
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setStep(2)} className="border border-[#D8D0C4] px-6 py-3 text-sm text-[#4A4540] hover:border-[#8C5E3A]" style={{ borderRadius: 'var(--radius)' }}>
                Back
              </button>
              <button
                type="button"
                disabled={!accepted}
                onClick={sendToWhatsApp}
                className="flex-1 bg-[#1C1915] px-8 py-4 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#8C5E3A] disabled:cursor-not-allowed disabled:opacity-40"
                style={{ borderRadius: 'var(--radius)' }}
              >
                {bankReady && !needsQuote ? 'I’ve paid — send on WhatsApp' : 'Send request on WhatsApp'}
              </button>
            </div>
            <p className="text-center text-xs text-[#7A726A]">
              Your appointment is not confirmed until Fatima replies. The website can’t check availability or payments.
            </p>
          </section>
        )}

        <div className="mt-14 border-t border-[#D8D0C4] pt-8 text-center">
          <p className="mb-2 text-sm text-[#7A726A]">Prefer to ask a question first?</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-[#8C5E3A] underline underline-offset-4 hover:text-[#1C1915]">
            Message Mainnasglam Beauty on Instagram
          </a>
        </div>
      </div>
    </main>
  )
}
