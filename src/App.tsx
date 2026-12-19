import { useEffect, useRef, useState, type ReactNode } from 'react'
import Desktop from './Desktop'

const paths: Record<string, ReactNode> = {
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4z"/></>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m4 9v-2a4 4 0 0 0-3-3.9"/></>,
  chart: <path d="M4 4v16h16M8 15v-3m5 3V9m5 6V6"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  shield: <><path d="m12 2 8 4v6c0 4-4 8-8 10-4-2-8-6-8-10V6z"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v13"/><path d="M6 9h3m6 0h3"/></>,
  bowl: <><path d="M3 13h18a9 9 0 0 1-18 0Zm5 8h8M8 9c-2-3 2-3 0-6m5 6c-2-3 2-3 0-6m5 6c-2-3 2-3 0-6"/></>,
  paw: <><path d="M7 19c-3-2 0-6 2-7 2-2 4-2 6 0 2 1 5 5 2 7-2 1-3-1-5-1s-3 2-5 1Z"/><ellipse cx="4.5" cy="9" rx="1.4" ry="2.2"/><ellipse cx="9" cy="5.5" rx="1.4" ry="2.2"/><ellipse cx="15" cy="5.5" rx="1.4" ry="2.2"/><ellipse cx="19.5" cy="9" rx="1.4" ry="2.2"/></>,
  sprout: <><path d="M12 21v-8m0 3C5 16 3 12 3 8c5 0 9 2 9 8Zm0-3c0-6 3-9 9-10 0 6-3 10-9 10Z"/></>,
  photo: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-4 3 3 4-5 5 6"/></>,
  share: <path d="M12 16V3m-4 4 4-4 4 4M6 12H4v8h16v-8h-2"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></>,
}

function Icon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{paths[name]}</svg>
}

const ngos = [
  { name: 'Little Lanterns', category: 'Education', area: 'Indiranagar', distance: '1.2 km', icon: 'book', tint: 'bg-[#fae5ec] text-[#9d304e]', effort: '2 hrs', description: 'Helping children in Bengaluru build a love of reading, one story at a time.', gifts: ['A pencil for a reading session', 'A storybook for the reading corner', 'A week of reading-club supplies'], proof: ['New books reached the reading corner', '24 learners joined Saturday story time', 'Classroom supply kit restocked'], event: 'Saturday Reading Circle', coordinator: 'Ananya Rao', time: '10:00 AM – 12:00 PM', point: 'Main gate of the community library', days: 3, slots: 8 },
  { name: 'Neighbourhood Thali', category: 'Food', area: 'Domlur', distance: '2.4 km', icon: 'bowl', tint: 'bg-[#fff0d4] text-[#865116]', effort: '₹5+', description: 'Making warm meals available to neighbours who need them.', gifts: ['A portion of dal', 'A fresh lunch for a neighbour', 'Ten lunches from the community kitchen'], proof: ['Fresh lunches packed at the kitchen', 'Rice and dal delivered to the pantry', 'Volunteers served the evening meal'], event: 'Community Lunch Prep', coordinator: 'Meera Iyer', time: '9:00 AM – 11:00 AM', point: 'Side entrance of the community kitchen', days: 4, slots: 5 },
  { name: 'Street Tails Collective', category: 'Animals', area: 'Ulsoor', distance: '3.1 km', icon: 'paw', tint: 'bg-[#eee5fa] text-[#69388e]', effort: '₹5+', description: 'Caring for Bengaluru’s street animals with regular meals and gentle support.', gifts: ['A small scoop of kibble', 'A meal at a neighbourhood feeder', 'Food supplies for a weekend feeding route'], proof: ['Feeding station bowls cleaned and refilled', 'Kibble delivered to neighbourhood feeders', 'New water bowls placed on the route'], event: 'Street Tails Feeding Walk', coordinator: 'Kabir Menon', time: '8:00 AM – 10:00 AM', point: 'Bench beside the park entrance', days: 6, slots: 4 },
  { name: 'Bengaluru Canopy', category: 'Environment', area: 'Jeevan Bima Nagar', distance: '3.8 km', icon: 'sprout', tint: 'bg-[#e5efdf] text-[#3d613a]', effort: '2 hrs', description: 'Growing and caring for native green spaces with local volunteers.', gifts: ['Mulch for a young sapling', 'A native seedling for the nursery', 'Supplies to care for a neighbourhood grove'], proof: ['Young saplings mulched at the grove', 'Native seedlings potted at the nursery', 'Tree guards repaired by volunteers'], event: 'Native Sapling Care', coordinator: 'Nisha Prasad', time: '7:30 AM – 9:30 AM', point: 'Green noticeboard by the garden gate', days: 8, slots: 9 },
]

const tabs = [
  { name: 'Discover', icon: 'compass' }, { name: 'Volunteer', icon: 'people' }, { name: 'Give', icon: 'heart' }, { name: 'Impact', icon: 'chart' },
] as const
type Tab = typeof tabs[number]['name']
export type Ngo = typeof ngos[number]
export type Receipt = { id: string; ngo: number; amount: number; tip: number; dates: Date[] }
export type Booking = { id: string; ngo: number; size: number; completed: boolean; slot?: number }
type Page = { kind: 'welcome' } | { kind: 'tab'; tab: Tab } | { kind: 'profile' | 'event'; ngo: number } | { kind: 'pass' | 'receipt'; id: string }
type Sheet = { kind: 'verified' | 'give' | 'pin' | 'success' | 'share' | 'location'; ngo?: number; receipt?: Receipt }

const surface = 'rounded-[22px] border border-line bg-white'
const primary = 'flex min-h-12 items-center justify-center gap-2 rounded-[15px] bg-brand px-4 py-2.5 text-base font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-[#ebd9dd] disabled:text-[#685359]'
const secondary = 'flex min-h-11 items-center justify-center gap-2 rounded-[14px] border border-line bg-white px-3 py-2 text-sm font-semibold text-brand-dark hover:bg-blush'
const iconButton = 'grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-ink hover:bg-blush'
const label = 'text-sm font-semibold text-brand-dark'
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`
function day(offset: number) { const date = new Date(); date.setDate(date.getDate() + offset); return date }
const formatDate = (date: Date) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
const eventDate = (index: number) => new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(day(ngos[index].days))

function Art() {
  return <svg aria-hidden="true" viewBox="0 0 342 226" className="block w-full">
    <defs>
      <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".8" fill="#ce7f8d" opacity=".26"/></pattern>
      <linearGradient id="heart-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eb6b7d"/><stop offset="1" stopColor="#ba2b4a"/></linearGradient>
    </defs>
    <rect width="342" height="226" rx="25" fill="#f9e3e7"/>
    <rect x="1" y="1" width="340" height="224" rx="24" fill="url(#dots)" stroke="#f1d7dd"/>
    <circle cx="171" cy="112" r="84" fill="#f5d1d9" opacity=".65"/>
    <circle cx="171" cy="112" r="70" fill="none" stroke="#fff8f5" strokeWidth="1.3"/>
    <ellipse cx="171" cy="112" rx="134" ry="52" transform="rotate(-16 171 112)" stroke="#bb6378" strokeWidth="1.2" strokeDasharray="3 5" fill="none"/>
    <ellipse cx="174" cy="169" rx="49" ry="9" fill="#a74d61" opacity=".13"/>
    <path d="M171 97c-10-23-43-26-52-2-9 24 19 48 52 71 33-23 61-47 52-71-9-24-42-21-52 2Z" fill="#a52c48" transform="translate(0 4)"/>
    <path d="M171 97c-10-23-43-26-52-2-9 24 19 48 52 71 33-23 61-47 52-71-9-24-42-21-52 2Z" fill="url(#heart-fill)"/>
    <path d="M128 100c2-8 9-12 16-12" stroke="#ffd5dd" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M143 122h14l6-11 8 21 7-13h18" fill="none" stroke="#fff7ef" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <g transform="translate(61 79) rotate(-13)"><rect x="-23" y="-22" width="46" height="46" rx="15" fill="#ddab68" opacity=".3" transform="translate(1 3)"/><rect x="-23" y="-23" width="46" height="46" rx="15" fill="#ffebb9"/><path d="M0-7c-4-3-8-3-12-2V8c4-1 8-1 12 2 4-3 8-3 12-2V-9c-4-1-8-1-12 2v17m-8-14 4 1m8 0 4-1" stroke="#8b4b22" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>
    <g transform="translate(275 65) rotate(12)"><rect x="-23" y="-22" width="46" height="46" rx="15" fill="#9aa984" opacity=".3" transform="translate(1 3)"/><rect x="-23" y="-23" width="46" height="46" rx="15" fill="#e6efda"/><path d="M0 12V1m0 6C-8 7-11 2-11-4c6 0 11 3 11 11Zm0-5c0-8 4-11 11-12 0 7-4 12-11 12Z" stroke="#476847" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>
    <g transform="translate(269 163) rotate(-11)"><rect x="-23" y="-22" width="46" height="46" rx="15" fill="#ce8b6d" opacity=".3" transform="translate(1 3)"/><rect x="-23" y="-23" width="46" height="46" rx="15" fill="#fff4e5"/><path d="M-12 1h24A12 12 0 0 1-12 1ZM-4 12h8M-6-3c-3-3 3-4 0-8M0-3c-3-3 3-4 0-8M6-3c-3-3 3-4 0-8" stroke="#9a473d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>
    <g fill="#a7334d"><path d="M181 31q2 8 10 10-8 2-10 10-2-8-10-10 8-2 10-10Z"/><path d="M85 151q2 7 9 9-7 2-9 9-2-7-9-9 7-2 9-9Z"/></g>
    <g fill="#c17d31"><path d="M121 44q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z"/><path d="M232 192q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z"/></g>
    <g fill="#bd6174"><circle cx="45" cy="137" r="2.5"/><circle cx="299" cy="116" r="2.5"/><circle cx="116" cy="184" r="2.5"/><circle cx="233" cy="44" r="2.5"/></g>
  </svg>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="sheet-title" onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[92dvh] w-full max-w-[390px] overflow-y-auto rounded-t-[30px] border border-line bg-paper text-ink shadow-2xl backdrop:bg-ink/45 md:inset-0 md:m-auto md:max-w-[480px] md:rounded-[26px]">
    <div className="p-5 pb-7 md:p-7">
      <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-line md:hidden" />
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="sheet-title" className="text-[25px] leading-tight font-bold">{title}</h2><button aria-label="Close sheet" onClick={close} className={iconButton}><Icon name="close" /></button></div>
      {children}
    </div>
  </dialog>
}

function Heading({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return <div className="mb-5 md:mb-7"><p className="mb-1 text-sm font-semibold tracking-wide text-brand-dark">{eyebrow}</p><h1 className="text-[34px] leading-[1.08] font-bold tracking-tight md:text-5xl">{title}</h1>{detail && <p className="mt-2 text-base leading-snug text-muted md:text-lg">{detail}</p>}</div>
}

function Tile({ ngo }: { ngo: typeof ngos[number] }) {
  return <span className={`grid size-12 shrink-0 place-items-center rounded-[15px] ${ngo.tint}`}><Icon name={ngo.icon} size={24}/></span>
}

const qrBits = ['111111100101101111111','100000101001001000001','101110101110001011101','101110100100101011101','101110100011101011101','100000101101001000001','111111101010101111111','000000000111000000000','101101110011001001011','100110001100111001101','011011100011001110111','001001001110100011010','110111101001011100100','000000001001001100011','111111101011101100001','100000101110001010101','101110100001101111010','101110101100010010001','101110101011111011110','100000100100101000011','111111101001001101011']

export default function App() {
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  const [stack, setStack] = useState<Page[]>([{ kind: 'welcome' }])
  const [historyIndex, setHistoryIndex] = useState(0)
  const historyEnd = useRef(0)
  const historySession = useRef(Date.now())
  const [sheet, setSheet] = useState<Sheet | null>(null)
  const [filter, setFilter] = useState('All')
  const [receipts, setReceipts] = useState<Receipt[]>(() => [{ id: 'HL-1001', ngo: 0, amount: 50, tip: 0, dates: [-12, -10, -7, -5].map(day) }])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [size, setSize] = useState(1)
  const [checks, setChecks] = useState<boolean[]>([false, false, false])
  const [choice, setChoice] = useState<number | 'Other'>(5)
  const [custom, setCustom] = useState('')
  const [tipOn, setTipOn] = useState(false)
  const [upi, setUpi] = useState('Google Pay')
  const [demoPin, setDemoPin] = useState(false)
  const [showName, setShowName] = useState(false)
  const [showAmount, setShowAmount] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const main = useRef<HTMLElement>(null)
  const page = stack[stack.length - 1]
  const active = [...stack].reverse().find((item): item is Extract<Page, { kind: 'tab' }> => item.kind === 'tab')?.tab ?? 'Discover'
  const welcome = page.kind === 'welcome'
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const change = () => setDesktop(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    if (desktop) return
    const session = historySession.current
    window.history.replaceState({ ...window.history.state, heartly: { session, index: 0, stack: [{ kind: 'welcome' }] } }, '')
    const restore = (event: PopStateEvent) => {
      const entry = event.state?.heartly
      if (entry?.session !== session) return
      setSheet(null)
      setStack(entry.stack)
      setHistoryIndex(entry.index)
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [desktop])
  useEffect(() => {
    window.scrollTo(0, 0)
    if (page.kind !== 'welcome') main.current?.focus({ preventScroll: true })
  }, [page])

  const navigate = (next: Page[]) => {
    const index = historyIndex + 1
    window.history.pushState({ ...window.history.state, heartly: { session: historySession.current, index, stack: next } }, '')
    historyEnd.current = index
    setSheet(null)
    setHistoryIndex(index)
    setStack(next)
  }
  const go = (next: Page) => navigate([...stack, next])
  const tab = (next: Tab) => {
    if (page.kind === 'tab' && page.tab === next) { setSheet(null); window.scrollTo(0, 0); return }
    navigate([{ kind: 'welcome' }, { kind: 'tab', tab: next }])
  }
  const back = () => { if (historyIndex > 0) window.history.back() }
  const slots = (index: number) => ngos[index].slots - bookings.filter((booking) => booking.ngo === index).reduce((sum, booking) => sum + booking.size, 0)
  const event = (index: number) => { setSize(1); setChecks([false, false, false]); go({ kind: 'event', ngo: index }) }
  const gift = (index: number) => { setChoice(5); setCustom(''); setTipOn(false); setUpi('Google Pay'); setDemoPin(false); setSheet({ kind: 'give', ngo: index }) }
  const amount = choice === 'Other' ? Number(custom) : choice
  const valid = Number.isInteger(amount) && amount >= 5 && amount <= 100000
  const tip = tipOn ? 5 : 0
  const confirmGift = (index: number) => {
    if (!valid || !demoPin) return
    const receipt: Receipt = { id: `HL-${1001 + receipts.length}`, ngo: index, amount, tip, dates: [new Date()] }
    setReceipts([receipt, ...receipts]); setSheet({ kind: 'success', receipt })
  }
  const confirmBooking = (index: number) => {
    if (!checks.every(Boolean) || size > slots(index)) return
    const booking = { id: `PASS-${301 + bookings.length}`, ngo: index, size, completed: false }
    setBookings([...bookings, booking]); go({ kind: 'pass', id: booking.id })
  }
  const showShare = (receipt: Receipt) => { setShowName(false); setShowAmount(false); setShareMessage(''); setSheet({ kind: 'share', receipt }) }

  function EventCard({ index }: { index: number }) {
    const ngo = ngos[index]
    return <button onClick={() => event(index)} className={`${surface} flex w-full items-center gap-3 p-3.5 text-left hover:border-brand md:p-5`}>
      <Tile ngo={ngo}/><span className="min-w-0 flex-1"><span className="block font-bold leading-tight">{ngo.event}</span><span className="mt-1 block text-sm text-muted">{eventDate(index)} · {ngo.area}</span><span className="mt-1 block text-sm font-medium text-brand-dark">{slots(index)} spots left · 2 hrs</span></span><Icon name="chevron" size={17} className="text-brand"/>
    </button>
  }

  function NgoCard({ index }: { index: number }) {
    const ngo = ngos[index]
    return <article className={`${surface} p-3.5 md:p-5`}>
      <button onClick={() => go({ kind: 'profile', ngo: index })} className="flex min-h-12 w-full items-center gap-3 text-left">
        <Tile ngo={ngo}/><span className="min-w-0 flex-1"><span className="block text-[17px] leading-tight font-bold">{ngo.name}</span><span className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">{ngo.category}<span className="inline-flex items-center gap-1 font-medium text-[#375f40]"><Icon name="shield" size={14}/> Verified</span></span></span><Icon name="chevron" size={17} className="text-brand"/>
      </button>
      <div className="my-3 flex items-center gap-3 text-sm text-muted"><span className="inline-flex items-center gap-1"><Icon name="pin" size={15}/>{ngo.distance} · {ngo.area}</span><span className="rounded-full bg-honey px-2.5 py-0.5 font-semibold text-[#704514]">{ngo.effort}</span></div>
      <div className="grid grid-cols-2 gap-2"><button onClick={() => gift(index)} className={`${primary} min-h-11! px-2! text-sm!`}>Give ₹5</button><button onClick={() => event(index)} className={secondary}>View events</button></div>
    </article>
  }

  function Content() {
    if (page.kind === 'welcome') return <section className="md:grid md:w-full md:grid-cols-[1fr_1.05fr] md:content-center md:gap-x-8 lg:gap-x-14">
      <div className="min-w-0 md:self-end">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-honey px-3 py-1.5 text-xs font-bold tracking-[.13em] text-[#69400e]"><span aria-hidden="true" className="text-sm leading-none">✦</span> GOOD BEGINS NEARBY</div>
        <h1 className="text-[clamp(33px,10vw,42px)] leading-[1.06] font-bold tracking-[-.045em] md:text-[clamp(35px,4.9vw,68px)]">Give ₹5.<br/>Show up for 2 hours.<br/><span className="text-brand">See what happened.</span></h1>
        <p className="mt-3.5 mb-5 max-w-[32ch] text-base leading-[1.4] text-muted md:mt-5 md:mb-0 md:text-lg lg:text-xl">Small acts make a big difference, right in your neighbourhood.</p>
      </div>
      <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center"><Art /></div>
      <div className="md:col-start-1 md:row-start-2">
        <div className="mt-5 grid gap-1.5 md:flex md:flex-wrap md:items-center md:gap-3">
          <button onClick={() => tab('Discover')} className={`${primary} relative min-h-[52px]! md:min-w-41 md:justify-start md:pr-11`}>Get started <Icon name="arrow" className="absolute right-4"/></button>
          <button onClick={() => tab('Discover')} className="flex min-h-11 items-center justify-center gap-2 rounded-[14px] text-base font-semibold text-brand-dark hover:bg-blush md:min-h-[52px] md:px-4">Browse as guest</button>
        </div>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted md:mt-4 md:justify-start"><Icon name="shield" size={15}/> Verified NGOs · Real-world causes</p>
      </div>
    </section>
    if (page.kind === 'tab') {
      if (page.tab === 'Discover') {
        const items = ngos.map((ngo, index) => ({ ngo, index })).filter(({ ngo }) => filter === 'All' || ngo.category === filter)
        return <><Heading eyebrow="GOOD BEGINS NEARBY" title="Discover nearby" detail="Find a local cause and help in a way that works for you."/>
          <div className="mb-4 flex flex-wrap gap-1.5" aria-label="Filter causes">{['All', ...ngos.map((ngo) => ngo.category)].map((item) => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full border px-2.5 text-sm font-medium ${filter === item ? 'border-brand bg-brand text-white' : 'border-line bg-white text-muted hover:bg-blush'}`}>{item}</button>)}</div>
          <p className="mb-2 text-sm font-semibold text-muted">{items.length} {items.length === 1 ? 'cause' : 'causes'} near you</p><div className="grid gap-3 md:grid-cols-2 md:gap-4">{items.map(({ index }) => <NgoCard key={index} index={index}/>)}</div></>
      }
      if (page.tab === 'Volunteer') return <><Heading eyebrow="GIVE YOUR TIME" title="Show up nearby" detail="A couple of hours can make someone’s day. Find a group event near you."/>
        {bookings.length > 0 && <section className="mb-6"><h2 className="mb-2 text-lg font-bold">Your bookings</h2><div className="grid gap-2">{bookings.map((booking) => <button key={booking.id} onClick={() => go({ kind: 'pass', id: booking.id })} className={`${surface} flex min-h-11 items-center justify-between gap-3 p-3 text-left font-semibold`}><span>{ngos[booking.ngo].event}<span className="block text-sm font-normal text-muted">{booking.completed ? 'Completed' : `${booking.size} ${booking.size === 1 ? 'person' : 'people'} · View pass`}</span></span><Icon name="chevron" size={17}/></button>)}</div></section>}
        <h2 className="mb-2 text-lg font-bold">Upcoming events</h2><div className="grid gap-3 md:grid-cols-2 md:gap-4">{ngos.map((ngo, index) => <EventCard index={index} key={ngo.name}/>)}</div></>
      if (page.tab === 'Give') return <><Heading eyebrow="SMALL GIFTS ADD UP" title="Give nearby" detail="Start with ₹5 and follow what your gift makes possible."/>
        <div className="mb-4 flex gap-2 rounded-2xl bg-honey p-3 text-sm font-medium text-[#69400e]"><Icon name="shield" size={19}/> Demo payments only. No money will move.</div>
        <div className="grid gap-3 md:grid-cols-2 md:gap-4">{ngos.map((ngo, index) => <article key={ngo.name} className={`${surface} flex items-center gap-3 p-3 md:p-5`}><Tile ngo={ngo}/><div className="min-w-0 flex-1"><h2 className="font-bold leading-tight">{ngo.name}</h2><p className="mt-1 text-sm text-muted">{ngo.category} · {ngo.distance}</p></div><button onClick={() => gift(index)} className={`${secondary} shrink-0 bg-blush`}>Give ₹5</button></article>)}</div></>
      const totals = [money(receipts.reduce((sum, receipt) => sum + receipt.amount, 0)), receipts.length, `${bookings.filter((booking) => booking.completed).length * 2} h`]
      return <><Heading eyebrow="YOUR GOOD ADDS UP" title="Your impact" detail="Your gifts and completed volunteering, in one place."/>
        <div className="mb-6 grid grid-cols-3 gap-2 md:gap-4">{['Total given', 'Gifts', 'Hours volunteered'].map((item, index) => <div key={item} className="rounded-2xl bg-blush px-2 py-3 text-center md:px-5 md:py-5 md:text-left"><p className="text-[22px] leading-tight font-bold break-words text-brand-dark md:text-4xl">{totals[index]}</p><p className="mt-1 text-sm leading-tight text-muted md:text-base">{item}</p></div>)}</div>
        <h2 className="mb-2 text-xl font-bold">Impact receipts</h2><div className="grid gap-2">{receipts.map((receipt) => <button key={receipt.id} onClick={() => go({ kind: 'receipt', id: receipt.id })} className={`${surface} flex w-full items-center gap-3 p-3 text-left hover:border-brand`}><Tile ngo={ngos[receipt.ngo]}/><span className="min-w-0 flex-1"><span className="block font-semibold leading-tight">{ngos[receipt.ngo].name}</span><span className="mt-1 block text-sm text-muted">{receipt.dates.length === 4 ? 'Proof added' : 'Received'} · {formatDate(receipt.dates[0])}</span></span><span className="font-bold text-brand-dark">{money(receipt.amount)}</span><Icon name="chevron" size={16}/></button>)}</div>
        <p className="mt-4 text-sm text-muted">Includes one sample gift. Changes last for this preview session.</p></>
    }
    if (page.kind === 'profile') {
      const ngo = ngos[page.ngo]
      return <><div className="mb-4 flex items-center gap-3"><Tile ngo={ngo}/><span className="text-sm font-semibold text-muted">{ngo.category} · {ngo.distance} away</span></div><Heading eyebrow={ngo.area} title={ngo.name} detail={ngo.description}/>
        <button onClick={() => setSheet({ kind: 'verified', ngo: page.ngo })} className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e8f1e8] px-4 text-sm font-semibold text-[#375f40]"><Icon name="shield" size={17}/> Verified NGO <Icon name="chevron" size={15}/></button>
        <section className={`${surface} mb-5 p-4`}><h2 className="mb-2 text-xl font-bold">What your gift does</h2>{ngo.gifts.map((outcome, index) => <div key={outcome} className="flex items-start gap-3 border-b border-line py-2.5 last:border-0"><span className="w-12 shrink-0 font-bold text-brand-dark">{money([5, 50, 500][index])}</span><span className="text-sm text-muted">{outcome}</span></div>)}<button onClick={() => gift(page.ngo)} className={`${primary} mt-2 w-full`}>Give ₹5</button></section>
        <section className="mb-5"><h2 className="mb-2 text-xl font-bold">Recent proof</h2><div className="grid gap-2">{ngo.proof.map((item, index) => <div key={item} className={`${surface} flex items-center gap-3 p-3`}><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${ngo.tint}`}><Icon name="photo" size={18}/></span><div><p className="text-sm font-semibold">{item}</p><p className="text-sm text-muted">{formatDate(day(-5 - index * 3))}</p></div></div>)}</div></section>
        <h2 className="mb-2 text-xl font-bold">Upcoming events</h2><EventCard index={page.ngo}/></>
    }
    if (page.kind === 'event') {
      const ngo = ngos[page.ngo]
      const remaining = slots(page.ngo)
      return <><Heading eyebrow={ngo.name} title={ngo.event} detail="Volunteer with a small group for two hours."/>
        <div className={`${surface} mb-4 grid gap-3 p-4 text-sm`}>{[
          ['calendar', `${eventDate(page.ngo)} · ${ngo.time}`], ['pin', ngo.area], ['people', `Coordinator: ${ngo.coordinator}`], ['clock', `${remaining} ${remaining === 1 ? 'spot' : 'spots'} left`],
        ].map(([icon, text]) => <div className="flex items-center gap-2" key={icon}><Icon name={icon} className="text-brand"/><span>{text}</span></div>)}</div>
        <section className={`${surface} mb-4 flex flex-wrap items-center justify-between gap-2 p-4`}><div><h2 className="font-bold">Group size</h2><p className="text-sm text-muted">Including you · max 5</p></div><div className="flex items-center gap-2"><button aria-label="Remove one person" className={`${iconButton} text-xl disabled:opacity-40`} disabled={size <= 1} onClick={() => setSize(size - 1)}>−</button><output aria-live="polite" className="w-4 text-center font-bold">{remaining ? size : 0}</output><button aria-label="Add one person" className={`${iconButton} text-xl disabled:opacity-40`} disabled={size >= Math.min(remaining, 5)} onClick={() => setSize(size + 1)}>+</button></div></section>
        <fieldset className={`${surface} mb-4 min-w-0 p-4`}><legend className="px-1 font-bold">Safety checklist</legend>{[`I know the meeting point: ${ngo.point}.`, 'I’ll stick with my booked group and coordinator.', 'If I need to leave early, I’ll tell the coordinator before I go.'].map((item, index) => <label key={item} className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm leading-snug"><input type="checkbox" className="size-5 shrink-0 accent-brand" checked={checks[index]} onChange={(e) => setChecks(checks.map((value, i) => i === index ? e.target.checked : value))}/>{item}</label>)}</fieldset>
        <button onClick={() => confirmBooking(page.ngo)} disabled={!checks.every(Boolean) || size > remaining} className={`${primary} w-full`}>{remaining ? `Confirm booking for ${size}` : 'Event is full'}</button></>
    }
    if (page.kind === 'pass') {
      const booking = bookings.find((entry) => entry.id === page.id)
      if (!booking) return null
      const ngo = ngos[booking.ngo]
      return <><Heading eyebrow={booking.completed ? 'VOLUNTEERING COMPLETE' : 'BOOKING CONFIRMED'} title={booking.completed ? 'Thanks for showing up!' : 'You’re on the list!'} detail="Your volunteer pass is ready."/>
        <div className={`${surface} mb-4 border-dashed p-5 text-center`}><h2 className="text-xl font-bold">{ngo.event}</h2><p className="mt-1 text-sm text-muted">{eventDate(booking.ngo)} · {ngo.time}</p><p className="mt-1 text-sm text-muted">{ngo.area} · {booking.size} {booking.size === 1 ? 'person' : 'people'}</p>
        <svg className="mx-auto my-4 size-36 rounded-xl bg-white p-2" viewBox="-2 -2 25 25" role="img" aria-label="Decorative prototype QR code"><path fill="currentColor" d={qrBits.flatMap((row, y) => [...row].map((bit, x) => bit === '1' ? `M${x} ${y}h1v1h-1z` : '')).join('')}/></svg>
        <p className="font-bold tracking-wide text-brand-dark">{booking.id}</p><p className="mt-1 text-sm text-muted">Demo QR · not for scanning</p></div>
        {!booking.completed && <button className={`${primary} mb-2 w-full`} onClick={() => setBookings(bookings.map((entry) => entry.id === booking.id ? { ...entry, completed: true } : entry))}>Simulate completing event</button>}
        <button className={`${secondary} w-full`} onClick={() => tab(booking.completed ? 'Impact' : 'Volunteer')}>{booking.completed ? 'View your impact' : 'Back to Volunteer'}</button></>
    }
    if (page.kind !== 'receipt') return null
    const receipt = receipts.find((entry) => entry.id === page.id)
    if (!receipt) return null
    const ngo = ngos[receipt.ngo]
    const hasProof = receipt.dates.length === 4
    return <><Heading eyebrow={`IMPACT RECEIPT · ${receipt.id}`} title={money(receipt.amount)} detail={`Gift to ${ngo.name}`}/>
      <section className={`${surface} mb-4 p-4`}><h2 className="mb-3 text-xl font-bold">Where your gift went</h2><ol>{['Received', 'Pooled', 'Used', 'Proof added'].map((status, index) => <li key={status} className="relative flex gap-3 pb-3 last:pb-0"><span className={`z-10 grid size-7 shrink-0 place-items-center rounded-full ${receipt.dates[index] ? 'bg-brand text-white' : 'bg-blush text-brand-dark'}`}>{receipt.dates[index] ? <Icon name="check" size={15}/> : <span className="size-1.5 rounded-full bg-current"/>}</span>{index < 3 && <span aria-hidden="true" className="absolute top-6 bottom-0 left-[13px] w-px bg-line"/>}<div><p className="font-semibold leading-tight">{status}</p><p className="text-sm text-muted">{receipt.dates[index] ? formatDate(receipt.dates[index]) : 'Pending'}</p></div></li>)}</ol></section>
      <figure className={`${surface} mb-4 overflow-hidden`}><div className={`grid h-27 place-content-center justify-items-center gap-2 ${ngo.tint}`}><Icon name="photo" size={31}/><span className="text-sm font-semibold">Proof photo placeholder</span></div><figcaption className="p-3 text-sm text-muted">{hasProof ? `${ngo.proof[0]} · ${formatDate(receipt.dates[3])}` : 'A photo and caption will appear once the NGO adds proof.'}</figcaption></figure>
      <button onClick={() => showShare(receipt)} className={`${primary} w-full`}><Icon name="share" size={18}/> Share receipt</button></>
  }

  const titles = { location: 'Your neighbourhood', verified: 'What does verified mean?', give: 'Make a small gift', pin: 'Mock UPI approval', success: 'Gift received!', share: 'Share your impact' }
  const close = () => setSheet(null)
  const currentNgo = sheet?.ngo === undefined ? undefined : ngos[sheet.ngo]
  const shareReceipt = sheet?.kind === 'share' ? sheet.receipt : undefined
  const shareText = shareReceipt ? `${showName ? 'Demo Giver' : 'A Heartly neighbour'} supported ${ngos[shareReceipt.ngo].name}${showAmount ? ` with ${money(shareReceipt.amount)}` : ''} on Heartly. Small acts make a big difference.` : ''

  const tabLinks = (desktop: boolean) => tabs.map(({ name, icon }) => <button key={name} onClick={() => tab(name)} aria-current={!welcome && name === active ? 'page' : undefined} className={desktop
    ? `flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold lg:gap-2 lg:px-4 ${!welcome && name === active ? 'bg-blush text-brand-dark' : 'text-muted hover:bg-blush'}`
    : `flex min-h-[55px] flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-medium ${name === active ? 'font-semibold text-brand-dark' : 'text-muted hover:bg-blush'}`
  }><span className={desktop ? 'grid place-items-center' : `grid h-7 w-12 place-items-center rounded-full ${name === active ? 'bg-blush' : ''}`}><Icon name={icon} size={19}/></span>{name}</button>)

  if (desktop) return <Desktop ngos={ngos} receipts={receipts} bookings={bookings}
    addReceipt={(receipt) => setReceipts((items) => [receipt, ...items])}
    addBooking={(booking) => setBookings((items) => [...items, booking])}
    completeBooking={(id) => setBookings((items) => items.map((item) => item.id === id ? { ...item, completed: true } : item))}/>

  return <div className="relative mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-paper shadow-[0_0_70px_#51222c18] md:max-w-none md:shadow-none">
    <nav aria-label="Browser controls" className="sticky top-0 z-30 flex items-center gap-1 border-b border-line bg-[#f7eeec] px-2.5 pb-1 pt-[max(4px,env(safe-area-inset-top))] md:px-5">
      <button aria-label="Browser back" disabled={historyIndex === 0} onClick={back} className="grid size-11 shrink-0 place-items-center rounded-full text-brand-dark hover:bg-blush disabled:text-muted/55 disabled:hover:bg-transparent"><Icon name="back" size={17}/></button>
      <button aria-label="Browser forward" disabled={historyIndex >= historyEnd.current} onClick={() => window.history.forward()} className="grid size-11 shrink-0 place-items-center rounded-full text-brand-dark hover:bg-blush disabled:text-muted/55 disabled:hover:bg-transparent"><Icon name="arrow" size={17}/></button>
      <div className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-muted md:mx-auto md:max-w-[460px]"><Icon name="globe" size={15}/><span>Heartly</span><span aria-hidden="true">·</span><span>Web preview</span></div>
      <div aria-hidden="true" className="hidden w-[92px] shrink-0 md:block"/>
    </nav>
    <header className="flex min-h-[76px] items-center justify-between gap-2 px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3 md:border-b md:border-line md:px-8 lg:px-12">
      <div className="flex items-center gap-2.5">{!welcome && page.kind !== 'tab' ? <button aria-label="Go back" onClick={back} className={iconButton}><Icon name="back"/></button> : <span className="grid size-9 place-items-center rounded-[12px] bg-brand text-white"><Icon name="heart" size={19} className="fill-current"/></span>}<span className="text-[26px] leading-none font-bold tracking-[-.045em]">Heartly<span className="text-brand">.</span></span></div>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex lg:gap-3">{tabLinks(true)}</nav>
      <button onClick={() => setSheet({ kind: 'location' })} className="flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-2.5 text-sm font-semibold text-muted hover:bg-blush md:justify-self-end md:px-4"><Icon name="pin" size={15} className="text-brand"/> Bengaluru</button>
    </header>
    <main ref={main} tabIndex={-1} className={`flex-1 px-5 pb-6 outline-none md:mx-auto md:w-full md:px-10 ${welcome ? 'pt-3 md:flex md:max-w-[1320px] md:items-center md:py-12 lg:px-14' : `pt-2 md:py-10 ${page.kind === 'tab' ? 'md:max-w-[1180px]' : 'md:max-w-[760px]'}`}`}>{Content()}</main>
    <nav aria-label="Main navigation" className="sticky bottom-0 z-20 grid grid-cols-4 border-t border-line bg-paper px-2 pt-1.5 pb-[max(7px,env(safe-area-inset-bottom))] md:hidden">
      {tabLinks(false)}
    </nav>
    {sheet && <Modal key={sheet.kind} title={titles[sheet.kind]} close={close}>
      {sheet.kind === 'location' && <><p className="mb-4 text-muted">This mock preview shows causes in and around Bengaluru. No location access is needed.</p><button className={`${primary} w-full`} onClick={() => tab('Discover')}>Explore Bengaluru</button></>}
      {sheet.kind === 'verified' && <><div className="mb-3 flex items-center gap-2 rounded-2xl bg-[#e8f1e8] p-3 font-semibold text-[#375f40]"><Icon name="shield"/> {currentNgo?.name}</div><p className="mb-4 text-muted">In Heartly, this badge would mean the team reviewed the NGO’s registration, checked its local coordinator, and confirmed it posts updates on how gifts are used. All NGOs and badges here are fictional.</p><button className={`${primary} w-full`} onClick={close}>Got it</button></>}
      {sheet.kind === 'give' && currentNgo && <><p className="mb-3 text-muted">To <strong>{currentNgo.name}</strong> · Demo only</p>
        <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Gift amount">{([5, 10, 20, 50, 'Other'] as const).map((item) => <button key={item} aria-pressed={choice === item} onClick={() => setChoice(item)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${choice === item ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink hover:bg-blush'}`}>{item === 'Other' ? item : money(item)}</button>)}</div>
        {choice === 'Other' && <label className="mb-3 block text-sm font-semibold">Custom amount (₹5–₹1,00,000)<input type="number" min={5} max={100000} step={1} inputMode="numeric" value={custom} onChange={(e) => setCustom(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3"/></label>}
        <div className={`${surface} mb-3 p-3 text-sm`}><h3 className="mb-2 font-bold">Fee breakdown</h3><div className="flex justify-between"><span>Gift to NGO</span><span>{valid ? money(amount) : '—'}</span></div><div className="mt-1 flex justify-between"><span>Payment fee</span><span>₹0</span></div><label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" checked={tipOn} onChange={(e) => setTipOn(e.target.checked)} className="size-5 shrink-0 accent-brand"/> Add ₹5 platform tip <span className="ml-auto">{money(tip)}</span></label><div className="flex justify-between border-t border-line pt-2 font-bold"><span>Total</span><span>{valid ? money(amount + tip) : '—'}</span></div></div>
        <fieldset className="mb-3"><legend className="mb-1 text-sm font-bold">Choose a UPI app</legend><div className="grid grid-cols-3 gap-1.5">{['Google Pay', 'PhonePe', 'Paytm'].map((item) => <label key={item} className={`flex min-h-11 cursor-pointer items-center justify-center gap-1 rounded-xl border px-1 text-center text-sm font-medium ${upi === item ? 'border-brand bg-blush text-brand-dark' : 'border-line bg-white text-muted'}`}><input type="radio" name="upi" value={item} checked={upi === item} onChange={() => setUpi(item)} className="shrink-0 accent-brand"/>{item}</label>)}</div></fieldset>
        <button disabled={!valid} onClick={() => { setDemoPin(false); setSheet({ kind: 'pin', ngo: sheet.ngo }) }} className={`${primary} w-full`}>Continue to mock UPI <Icon name="arrow" size={18}/></button>
      </>}
      {sheet.kind === 'pin' && sheet.ngo !== undefined && <><div className="rounded-2xl bg-blush p-4 text-center"><p className={label}>{upi} · Simulation</p><p className="mt-1 text-[34px] font-bold">{money(amount + tip)}</p><p className="text-sm text-muted">To {currentNgo?.name}{tip ? ' + platform tip' : ''}</p></div><p className="mt-3 text-sm text-muted">Use the sample PIN below. Never enter a real UPI PIN here.</p><div className="my-3 flex justify-center gap-2" aria-label={demoPin ? 'Demo PIN filled' : 'Demo PIN empty'}>{[0, 1, 2, 3].map((digit) => <span key={digit} aria-hidden="true" className="grid size-11 place-items-center rounded-xl border border-line bg-white text-xl text-brand-dark">{demoPin ? '•' : '–'}</span>)}</div><button onClick={() => setDemoPin(true)} className={`${secondary} mb-2 w-full`}>Use sample PIN</button><button disabled={!demoPin} onClick={() => confirmGift(sheet.ngo!)} className={`${primary} w-full`}>Confirm mock payment</button><button className={`${secondary} mt-2 w-full`} onClick={() => setSheet({ kind: 'give', ngo: sheet.ngo })}>Back to gift options</button></>}
      {sheet.kind === 'success' && sheet.receipt && <><div className="mb-4 rounded-2xl bg-[#e8f1e8] p-4 text-[#375f40]"><p className="flex items-center gap-2 font-bold"><Icon name="check"/> {money(sheet.receipt.amount)} for {ngos[sheet.receipt.ngo].name}</p><p className="mt-1 text-sm">This was a mock payment. No money was transferred.</p></div><button onClick={() => go({ kind: 'receipt', id: sheet.receipt!.id })} className={`${primary} w-full`}>View impact receipt</button><button onClick={() => tab('Impact')} className={`${secondary} mt-2 w-full`}>Go to Impact</button></>}
      {shareReceipt && <><div className="mb-3 rounded-[22px] bg-blush p-5 text-brand-dark"><p className="mb-2 flex items-center gap-2 font-bold"><Icon name="heart" size={17}/> Heartly.</p><p className="text-[22px] leading-tight font-bold">{showName ? 'Demo Giver' : 'A Heartly neighbour'} supported {ngos[shareReceipt.ngo].name}.</p>{showAmount && <p className="mt-2 text-lg font-semibold">{money(shareReceipt.amount)} gifted</p>}<p className="mt-2 text-sm">Small acts make a big difference.</p></div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={showName} onChange={(e) => { setShowName(e.target.checked); setShareMessage('') }} className="size-5 accent-brand"/> Show demo giver name</label><label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={showAmount} onChange={(e) => { setShowAmount(e.target.checked); setShareMessage('') }} className="size-5 accent-brand"/> Show gift amount</label>
        <button className={`${primary} mt-2 w-full`} onClick={async () => { try { await navigator.clipboard.writeText(shareText); setShareMessage('Share text copied.') } catch { setShareMessage('Copy unavailable. Select the text below to copy it.') } }}>Copy share text</button>
        {shareMessage && <p role="status" className="mt-2 text-sm text-muted">{shareMessage}</p>}{shareMessage.startsWith('Copy unavailable') && <textarea aria-label="Share text" readOnly value={shareText} onFocus={(e) => e.target.select()} className="mt-2 min-h-20 w-full rounded-xl border border-line bg-white p-2 text-sm"/>}</>}
    </Modal>}
  </div>
}
