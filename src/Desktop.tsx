import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Booking, Ngo, Receipt } from './App'
import { HeartlyMark, HeartlyWordmark, heartPath } from './HeartlyBrand'
import DesktopHome, { webCard, webPrimary, tiers } from './DesktopHome'
import { ForNgos, NeedPage, WorkspaceActions, needItems, useDesktopWorkflows } from './DesktopWorkflows'

type Props = { ngos: Ngo[]; receipts: Receipt[]; bookings: Booking[]; addReceipt: (receipt: Receipt) => void; addBooking: (booking: Booking) => void; completeBooking: (id: string) => void }
type DialogState = { type: 'gift'; ngo: number } | { type: 'pass'; booking: Booking; slot: number } | { type: 'note'; title: string; text: string } | { type: 'signin' | 'search' }
const shell = 'mx-auto w-full max-w-[1120px] px-6 xl:px-0'
const grid = 'grid grid-cols-12 gap-5 lg:gap-6'
const panel = webCard
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-base leading-tight font-semibold focus-visible:outline-web-teal disabled:cursor-not-allowed disabled:opacity-55'
const solid = `${button} bg-web-teal text-white enabled:hover:bg-web-deep`
const plain = `${button} border border-web-line bg-white text-web-deep hover:bg-web-mint`
const field = 'min-h-11 w-full rounded-xl border border-web-line bg-white px-3 py-2 text-base text-web-ink hover:border-web-teal focus:border-web-teal'
const eyebrow = 'text-sm font-bold tracking-[.14em] text-web-teal uppercase'
const link = 'font-semibold text-web-teal underline-offset-4 hover:underline'
const h2 = 'font-display text-[27px] leading-tight font-semibold tracking-tight'
const category = ['bg-[#fae5ec] text-[#9d304e]', 'bg-[#fff0d4] text-[#865116]', 'bg-[#eee5fa] text-[#69388e]', 'bg-[#f6dedb] text-[#843e36]']
const sections = ['Dashboard', 'Events', 'Needs', 'Donations', 'Volunteers', 'Partners', 'Proof']
const discoverTypes = ['Events', 'Causes', 'Needs', 'NGOs']
const money = (n: number) => `₹${n.toLocaleString('en-IN')}`
const offsetDay = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d }
const date = (d: Date) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(d)
const dateInput = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const pathOf = () => window.location.hash.slice(2) || 'home'
const slotsOf = (ngo: Ngo) => [ngo.time, '3:00 PM – 5:00 PM']
const safePdf = (s: string) => s.normalize('NFKD').replace(/[^\x20-\x7E]/g, '-').replace(/[\\()]/g, '\\$&')
const sampleReceipts: Receipt[] = [
  { id: 'HF-201', ngo: 1, amount: 20, tip: 0, dates: [-16, -15, -12, -10].map(offsetDay) },
  { id: 'HF-202', ngo: 3, amount: 50, tip: 0, dates: [-11, -10, -8, -4].map(offsetDay) },
  { id: 'HF-203', ngo: 2, amount: 10, tip: 0, dates: [-3, -2].map(offsetDay) },
]
const marks: Record<string, ReactNode> = {
  hand: <><path d="M3 13h3l4 3h5a2 2 0 0 0 0-4h-4l-2-2H3m0 9h4l4 2 7-3 3-4a1.7 1.7 0 0 0-2.6-2L17 14"/><path d="M14 5c0-3-5-3-5 0 0 2 5 5 5 5s5-3 5-5c0-3-5-3-5 0Z"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>, search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
  shield: <><path d="m12 2 8 4v6c0 4-4 8-8 10-4-2-8-6-8-10V6z"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/></>,
  heart: <path d={heartPath}/>, photo: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-4 3 3 4-5 5 6"/></>,
  check: <path d="m5 12 4 4L19 6"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  book: <path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v13"/>,
  bowl: <path d="M3 13h18a9 9 0 0 1-18 0Zm5 8h8M8 9c-2-3 2-3 0-6m5 6c-2-3 2-3 0-6m5 6c-2-3 2-3 0-6"/>,
  paw: <><path d="M7 19c-3-2 0-6 2-7 2-2 4-2 6 0 2 1 5 5 2 7-2 1-3-1-5-1s-3 2-5 1Z"/><path d="M5 8v2m4-6v2m6-2v2m4 2v2"/></>,
  sprout: <path d="M12 21v-8m0 3C5 16 3 12 3 8c5 0 9 2 9 8Zm0-3c0-6 3-9 9-10 0 6-3 10-9 10Z"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{marks[name]}</svg>
}
function Logo() {
  return <a href="#/home" aria-label="Heartly home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg text-ink hover:text-brand"><HeartlyMark/><HeartlyWordmark/></a>
}
function Photo({ ngo, index, className = '' }: { ngo: Ngo; index: number; className?: string }) {
  return <div className={`relative grid h-28 place-content-center overflow-hidden ${category[index]} ${className}`}><svg aria-hidden="true" viewBox="0 0 280 112" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-25"><path d="M-10 107 74 41l35 26 57-50 124 90M-10 125 74 59l35 26 57-50 124 90" fill="none" stroke="currentColor"/><circle cx="215" cy="27" r="13" fill="none" stroke="currentColor"/></svg><span className="relative grid size-12 place-items-center rounded-2xl bg-white/75"><Icon name={ngo.icon} size={25}/></span></div>
}
function Title({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return <div className="mb-7"><p className={eyebrow}>{kicker}</p><h1 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.06] font-semibold tracking-[-.045em]">{title}</h1>{text && <p className="mt-3 max-w-[62ch] text-lg text-web-ink">{text}</p>}</div>
}
function Popup({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close() }, [])
  return <dialog ref={ref} aria-labelledby="heartly-dialog" onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[480px] overflow-auto rounded-[24px] border border-web-line bg-web-paper text-web-ink shadow-xl backdrop:bg-web-ink/55">
    <div className="p-6"><div className="mb-4 flex items-center justify-between gap-3"><h2 id="heartly-dialog" className={h2}>{title}</h2><button className={`${plain} px-3`} aria-label="Close dialog" onClick={close}><Icon name="close"/></button></div>{children}</div>
  </dialog>
}
function save(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function pdf(receipt: Receipt, ngo: Ngo) {
  const rows = ['Heartly - Impact receipt', `Receipt: ${receipt.id}`, `NGO: ${ngo.name}`, `Gift: INR ${receipt.amount}  |  Tip: INR ${receipt.tip}`, ...['Received', 'Pooled', 'Used', 'Proof added'].map((s, i) => `${s}: ${receipt.dates[i] ? date(receipt.dates[i]) : 'Pending'}`), 'Demo receipt - no money was transferred.']
  savePdf(`${receipt.id}.pdf`, rows)
}
function savePdf(filename: string, rows: string[]) {
  const stream = `BT /F1 15 Tf 54 780 Td 25 TL ${rows.map((s, i) => `${i ? 'T* ' : ''}(${safePdf(s)}) Tj`).join('\n')} ET`
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`]
  let file = '%PDF-1.4\n'; const offsets = [0]
  objects.forEach((body, i) => { offsets.push(file.length); file += `${i + 1} 0 obj\n${body}\nendobj\n` })
  const start = file.length
  file += `xref\n0 ${offsets.length}\n0000000000 65535 f \n${offsets.slice(1).map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`
  save(filename, file, 'application/pdf')
}

function Gift({ initial, ngos, add, onReceipt }: { initial: number; ngos: Ngo[]; add: Props['addReceipt']; onReceipt: (id: string) => void }) {
  const [ngo, setNgo] = useState(initial)
  const [amount, setAmount] = useState(5)
  const [custom, setCustom] = useState(false)
  const [tip, setTip] = useState(false)
  const [upi, setUpi] = useState('Google Pay')
  const [stage, setStage] = useState(0)
  const [result, setResult] = useState<Receipt>()
  const valid = Number.isInteger(amount) && amount >= 5 && amount <= 100000
  const confirm = () => {
    if (!valid || result) return
    const receipt = { id: `HF-${Date.now()}`, ngo, amount, tip: tip ? 5 : 0, dates: [new Date()] }
    add(receipt); setResult(receipt); setStage(2)
  }
  if (stage === 2 && result) return <div><div className="mb-4 rounded-2xl bg-[#e8f1e8] p-4 text-[#375f40]"><p className="flex items-center gap-2 text-lg font-bold"><Icon name="check"/> Gift received</p><p className="mt-2">{money(result.amount)} for {ngos[result.ngo].name}. No money was transferred.</p></div><button className={`${solid} w-full`} onClick={() => onReceipt(result.id)}>View impact receipt <Icon name="arrow"/></button></div>
  if (stage === 1) return <div className="space-y-4">
    <p className="text-web-muted">{money(amount + (tip ? 5 : 0))} total · {ngos[ngo].name}</p>
    {upi === 'Scan QR' ? <div className="rounded-2xl bg-web-mint p-4 text-center"><img src={`${import.meta.env.BASE_URL}heartly-demo-qr.svg`} alt="Scannable QR containing a demo-only message" className="mx-auto size-36"/><p className="mt-2">This code contains demo text only. It cannot move money.</p></div> : <p className="rounded-2xl bg-web-mint p-4">This simulates approval in {upi}. No app will open and no PIN is needed.</p>}
    <button className={`${solid} w-full`} onClick={confirm}>Simulate successful payment</button><button className={`${plain} w-full`} onClick={() => setStage(0)}>Back to gift options</button>
  </div>
  return <div className="space-y-4">
    <label className="block font-semibold">Giving to<select className={`${field} mt-1`} value={ngo} onChange={(e) => setNgo(Number(e.target.value))}>{ngos.map((n, i) => <option value={i} key={n.name}>{n.name}</option>)}</select></label>
    <div className="flex flex-wrap gap-2" aria-label="Gift amount">{[5, 10, 20, 50].map((n) => <button key={n} aria-pressed={!custom && n === amount} className={!custom && n === amount ? solid : plain} onClick={() => { setAmount(n); setCustom(false) }}>{money(n)}</button>)}<button aria-pressed={custom} className={custom ? solid : plain} onClick={() => setCustom(true)}>Other</button></div>
    {custom && <label className="block font-semibold">Custom amount (₹5–₹1,00,000)<input className={`${field} mt-1`} type="number" min={5} max={100000} value={amount || ''} onChange={(e) => setAmount(Number(e.target.value))}/></label>}
    <div className={`${panel} space-y-2 p-4`}><h3 className="font-bold">Fee breakdown</h3><p className="flex justify-between">Gift to NGO <span>{valid ? money(amount) : '—'}</span></p><p className="flex justify-between">Payment fee <span>₹0</span></p><label className="flex min-h-11 items-center gap-2"><input className="size-5 accent-web-teal" type="checkbox" checked={tip} onChange={(e) => setTip(e.target.checked)}/> Add an optional ₹5 tip <span className="ml-auto">{money(tip ? 5 : 0)}</span></label><p className="flex justify-between border-t border-web-line pt-2 font-bold">Total <span>{valid ? money(amount + (tip ? 5 : 0)) : '—'}</span></p></div>
    <fieldset><legend className="mb-2 font-semibold">Mock UPI option</legend><div className="grid grid-cols-2 gap-2">{['Google Pay', 'PhonePe', 'Paytm', 'Scan QR'].map((item) => <label key={item} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 ${item === upi ? 'border-web-teal bg-web-mint' : 'border-web-line bg-white hover:bg-web-mint'}`}><input className="accent-web-teal" type="radio" name="web-upi" checked={upi === item} onChange={() => setUpi(item)}/>{item}</label>)}</div></fieldset>
    <button className={`${solid} w-full`} disabled={!valid} onClick={() => setStage(1)}>{upi === 'Scan QR' ? 'Show demo QR' : `Continue with ${upi}`}</button>
  </div>
}

function BookingForm({ ngo, index, free, book }: { ngo: Ngo; index: number; free: (index: number, slot: number) => number; book: (ngo: number, size: number, slot: number) => void }) {
  const [slot, setSlot] = useState(0)
  const [size, setSize] = useState(1)
  const [safe, setSafe] = useState(false)
  const spots = free(index, slot)
  return <div className={`${panel} space-y-4 p-5 lg:sticky lg:top-24`}>
    <h2 className={h2}>Book your place</h2>
    <label className="block font-semibold">Time slot<select className={`${field} mt-1`} value={slot} onChange={(e) => { setSlot(Number(e.target.value)); setSize(1) }}>{slotsOf(ngo).map((time, i) => <option key={time} value={i}>{time} · {free(index, i)} left</option>)}</select></label>
    <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="font-semibold">Group size</p><p className="text-web-muted">Up to 5, including you</p></div><div className="flex items-center gap-2"><button className={plain} aria-label="Remove person" disabled={size === 1} onClick={() => setSize(size - 1)}>−</button><output aria-live="polite">{size}</output><button className={plain} aria-label="Add person" disabled={size >= Math.min(5, spots)} onClick={() => setSize(size + 1)}>+</button></div></div>
    <label className="flex min-h-11 cursor-pointer items-start gap-2 py-2"><input type="checkbox" checked={safe} onChange={(e) => setSafe(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-web-teal"/> I’ve read the safety and logistics checklist.</label>
    <button className={`${solid} w-full`} disabled={!safe || size > spots} onClick={() => book(index, size, slot)}>{spots ? 'Book this event' : 'Slot is full'}</button>
  </div>
}

function ReceiptShare({ receipt, ngo }: { receipt: Receipt; ngo: Ngo }) {
  const [name, setName] = useState(false)
  const [amount, setAmount] = useState(false)
  const [status, setStatus] = useState('')
  const text = `${name ? 'Demo giver' : 'A Heartly neighbour'} supported ${ngo.name}${amount ? ` with ${money(receipt.amount)}` : ''}.`
  return <section className={`${panel} p-5`}><h2 className={h2}>Share</h2><div className="my-3 rounded-xl bg-web-mint p-4 text-web-deep"><p className="mb-2 flex items-center gap-2 text-ink"><HeartlyMark/><HeartlyWordmark/></p><p className="text-lg font-semibold">{text}</p></div>
    <label className="flex min-h-11 items-center gap-2"><input className="size-5 accent-web-teal" type="checkbox" checked={name} onChange={(e) => { setName(e.target.checked); setStatus('') }}/> Show demo name</label>
    <label className="flex min-h-11 items-center gap-2"><input className="size-5 accent-web-teal" type="checkbox" checked={amount} onChange={(e) => { setAmount(e.target.checked); setStatus('') }}/> Show amount</label>
    <button className={plain} onClick={async () => { try { await navigator.clipboard.writeText(text); setStatus('Share text copied.') } catch { setStatus('Select the text in the card to copy it.') } }}>Copy share text</button>{status && <p role="status" className="mt-2 text-web-muted">{status}</p>}
  </section>
}

function MapPanel({ ngos, results, active, select }: { ngos: Ngo[]; results: number[]; active: number; select: (i: number) => void }) {
  const positions = [[73, 32], [66, 72], [32, 27], [85, 59]]
  return <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-web-line bg-web-mint" aria-label="Illustrated Bengaluru map">
    <svg viewBox="0 0 440 420" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true"><defs><pattern id="map-blocks" width="49" height="41" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><rect width="42" height="34" fill="#fff7ee" stroke="#ebd6db"/></pattern></defs><rect width="440" height="420" fill="url(#map-blocks)"/><path d="M0 104 64 116l34-19 46 9 18 38-28 21-62-2-23 19L0 175Z" fill="#dfccd9"/><path d="M0 307Q145 224 440 139M166 0q37 109 66 204t93 216M0 51q157 139 440 284" stroke="#e6cd89" strokeWidth="9" fill="none"/><path d="M0 307Q145 224 440 139M166 0q37 109 66 204t93 216M0 51q157 139 440 284" stroke="#fff5db" strokeWidth="5" fill="none"/><path d="M267 33h80v51h-80ZM18 315h77v74H18Z" fill="#efd1d5"/></svg>
    {results.map((i) => <button key={i} aria-label={`Show ${ngos[i].name} on map`} aria-pressed={active === i} onClick={() => select(i)} className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white shadow ${active === i ? 'bg-web-deep text-white ring-2 ring-web-teal' : 'bg-web-amber text-web-deep hover:bg-web-mint'}`} style={{ left: `${positions[i][0]}%`, top: `${positions[i][1]}%` }}><Icon name="pin" size={20}/></button>)}
    <div className="absolute inset-x-3 bottom-3 rounded-xl border border-web-line bg-white p-3 font-semibold text-web-deep">{results.includes(active) ? <a href={`#/ngo/${active}`} className={link}>{ngos[active].name} · {ngos[active].area}</a> : 'Select a map pin'}<span className="block font-normal text-web-muted">Illustrative map · not for navigation</span></div>
  </div>
}

export default function Desktop({ ngos, receipts, bookings, addReceipt, addBooking, completeBooking }: Props) {
  const [route, setRoute] = useState(pathOf)
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const [hi, setHi] = useState(false)
  const [signedIn, setSignedIn] = useState(false)
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ distance: '', cause: '', mode: '', date: '', effort: '', group: false })
  const [filterOpen, setFilterOpen] = useState(false)
  const [map, setMap] = useState(false)
  const [mapActive, setMapActive] = useState(0)
  const [sort, setSort] = useState('nearest')
  const [ledgerStatus, setLedgerStatus] = useState('')
  const [ledgerNgo, setLedgerNgo] = useState('')
  const [ledgerSort, setLedgerSort] = useState('newest')
  const [ledgerPage, setLedgerPage] = useState(1)
  const [proofDone, setProofDone] = useState<string[]>([])
  const work = useDesktopWorkflows()
  const main = useRef<HTMLElement>(null)
  const [page, key] = route.split('/')
  const discoverType = discoverTypes.find(item => item.toLowerCase() === key) ?? 'Causes'
  const index = Number(key)
  const allReceipts = [...receipts, ...sampleReceipts]
  const gift = (ngo = 0) => setDialog({ type: 'gift', ngo })
  const note = (title: string, text: string) => setDialog({ type: 'note', title, text })
  const nav = (r: string) => { setDialog(null); window.location.hash = `/${r}` }
  const t = (en: string, hindi: string) => hi ? hindi : en
  const free = (i: number, slot: number) => Math.max(0, (slot ? 5 : ngos[i].slots) - bookings.filter((b) => b.ngo === i && (b.slot ?? 0) === slot).reduce((sum, b) => sum + b.size, 0))
  const book = (ngo: number, size: number, slot: number) => {
    if (free(ngo, slot) < size) return
    const booking = { id: `HF-PASS-${bookings.length + 301}`, ngo, size, completed: false, slot }
    addBooking(booking); setDialog({ type: 'pass', booking, slot })
  }
  useEffect(() => {
    const previous = document.title
    document.title = 'Heartly — Do good close to home'
    const read = () => { setRoute(pathOf()); setDialog(null) }
    window.addEventListener('hashchange', read)
    return () => { document.title = previous; window.removeEventListener('hashchange', read) }
  }, [])
  useEffect(() => {
    if (page === 'home' && key) document.getElementById(key)?.scrollIntoView()
    else window.scrollTo(0, 0)
    if (page !== 'home') main.current?.focus({ preventScroll: true })
  }, [page, key])
  const active = ['ngo', 'discover', 'verify', 'need', 'event', 'volunteer'].includes(page) ? 'discover' : ['impact', 'receipt'].includes(page) ? 'impact' : ['for-ngos','ngo-dashboard'].includes(page) ? 'for-ngos' : key ? `home/${key}` : ''
  const selectFilter = (name: 'distance' | 'cause' | 'mode' | 'date' | 'effort', value: string) => setFilters({ ...filters, [name]: value })
  const result = ngos.map((n, i) => ({ n, i })).filter(({ n, i }) =>
    (!query || `${n.name} ${n.area} ${n.category} ${n.event} ${needItems[i]}`.toLowerCase().includes(query.toLowerCase())) &&
    (!filters.distance || parseFloat(n.distance) <= Number(filters.distance)) &&
    (!filters.cause || n.category === filters.cause) &&
    (!filters.mode || (filters.mode === 'time' ? free(i, 0) + free(i, 1) > 0 : filters.mode === 'resources' ? !!needItems[i] : n.gifts.length > 0)) &&
    (!filters.date || dateInput(offsetDay(n.days + (discoverType === 'Needs' ? 3 : 0))) === filters.date) &&
    (!filters.effort || n.effort === filters.effort) &&
    (!filters.group || Math.max(free(i, 0), free(i, 1)) >= 5)
  ).sort((a, b) => sort === 'name' ? a.n.name.localeCompare(b.n.name) : sort === 'soon' ? a.n.days - b.n.days : parseFloat(a.n.distance) - parseFloat(b.n.distance))
  const visibleReceipts = allReceipts.filter((r) => (!ledgerNgo || r.ngo === Number(ledgerNgo)) && (!ledgerStatus || (ledgerStatus === 'proof' ? r.dates.length === 4 : r.dates.length < 4))).sort((a, b) => ledgerSort === 'amount' ? b.amount - a.amount : ledgerSort === 'oldest' ? +a.dates[0] - +b.dates[0] : +b.dates[0] - +a.dates[0])
  const pages = Math.max(1, Math.ceil(visibleReceipts.length / 3))
  const current = Math.min(ledgerPage, pages)

  const stat = (label: string, value: ReactNode) => <div key={label} className={`${panel} p-5`}><p className="text-web-muted">{label}</p><p className="mt-2 text-[32px] leading-tight font-extrabold tracking-tight text-web-deep">{value}</p></div>
  const badge = <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f1e8] px-2.5 py-1 text-sm font-semibold text-[#375f40]"><Icon name="shield" size={15}/> Verified</span>
  const resultTitle = (i: number) => discoverType === 'Events' ? ngos[i].event : discoverType === 'Needs' ? needItems[i] : ngos[i].name
  const resultAction = (i: number) => discoverType === 'Events' ? `#/event/${i}` : discoverType === 'Needs' ? `#/need/${i}` : `#/ngo/${i}`
  const proof = (i: number, item = 0) => {
    const published = date(offsetDay(-2 - i - item * 3))
    const preview = <><Photo ngo={ngos[i]} index={i}/><div className="p-4"><p className="mb-1 text-sm font-semibold text-web-teal">{ngos[i].name} · {published}</p><h3 className="font-bold group-hover:text-web-teal">{ngos[i].proof[item]}</h3></div></>
    return <article className={`${panel} group overflow-hidden hover:border-web-teal focus-within:border-web-teal`}>{page === 'ngo' ? <button onClick={() => note(ngos[i].proof[item], `${ngos[i].name} · ${published}. This is a sample proof update; no real photo was uploaded.`)} className="block w-full rounded-2xl text-left">{preview}</button> : <a href={`#/ngo/${i}`} className="block rounded-2xl">{preview}</a>}</article>
  }
  const eventCard = (i: number) => <a key={i} href={`#/event/${i}`} className={`${panel} flex min-h-20 items-center gap-3 p-4 hover:border-web-teal hover:bg-web-mint`}><span className={`grid size-12 shrink-0 place-items-center rounded-xl ${category[i]}`}><Icon name="calendar"/></span><span className="flex-1"><span className="block font-bold">{ngos[i].event}</span><span className="block text-web-muted">{date(offsetDay(ngos[i].days))} · {ngos[i].area}</span></span><Icon name="arrow"/></a>
  const filterControl = <div className="space-y-4">
    {([
      ['distance', 'Distance', [['', 'Any distance'], ['2', 'Within 2 km'], ['3', 'Within 3 km'], ['5', 'Within 5 km']]],
      ['cause', 'Cause', [['', 'All causes'], ...ngos.map((n) => [n.category, n.category])]],
      ['mode', 'Type', [['', 'Any type'], ['time', 'Volunteer time'], ['money', 'Give money'], ['resources', 'Offer resources']]],
      ['effort', 'Effort', [['', 'Any effort'], ['2 hrs', '2 hours'], ['₹5+', '₹5+']]],
    ] as const).map(([name, label, options]) => <label key={name} className="block font-semibold">{label}<select className={`${field} mt-1`} value={filters[name]} onChange={(e) => selectFilter(name, e.target.value)}>{options.map(([value, display]) => <option key={value} value={value}>{display}</option>)}</select></label>)}
    <label className="block font-semibold">Event date<input className={`${field} mt-1`} type="date" value={filters.date} onChange={(e) => selectFilter('date', e.target.value)}/></label>
    <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-web-teal" checked={filters.group} onChange={(e) => setFilters({ ...filters, group: e.target.checked })}/> Group-friendly (5 spots)</label>
    <button className={`${plain} w-full`} onClick={() => { setFilters({ distance: '', cause: '', mode: '', date: '', effort: '', group: false }); setQuery(''); setSearch('') }}>Clear filters</button>
  </div>
  const verify = <section className="rounded-[24px] border border-web-line bg-web-mint p-6 lg:p-8"><p className={eyebrow}>Built on trust</p><h2 className={`${h2} mt-2`}>{t('Know who you’re helping.', 'जानें कि आप किसकी मदद कर रहे हैं।')}</h2><div className="mt-5 grid grid-cols-3 gap-4">{tiers.map(([title, text], i) => <div key={title} className="rounded-2xl border border-web-line bg-white p-4"><p className="mb-2 text-sm font-bold text-web-teal">TIER 0{i+1}</p><h3 className="font-bold">{title}</h3><p className="mt-1">{text}</p></div>)}</div></section>

  function content() {
    if (page === 'home') return <DesktopHome ngos={ngos} Icon={Icon} hi={hi} receipt="HL-1001" eventDate={i => date(offsetDay(ngos[i].days))} slots={i => free(i,0) + free(i,1)}/>
    if (page === 'for-ngos') return <ForNgos view={key} state={work}/>
    if (page === 'need' && ngos[index]) return <NeedPage key={index} ngo={ngos[index]} index={index} state={work} deadline={date(offsetDay(ngos[index].days + 3))}/>
    if (page === 'verify') return <><Title kicker="Transparency" title="How we verify NGOs" text="All organisations and proof in this prototype are fictional. These tiers show how Heartly would present its checks."/>{verify}</>
    if (page === 'discover') return <><Title kicker="Bengaluru · Local causes" title={t('Discover near you', 'पास में खोजें')} text="Find a verified NGO, make a small gift, or show up for a local event."/>
      <nav aria-label="Discover types" className="mb-5 flex flex-wrap gap-2">{discoverTypes.map(item => <a key={item} aria-current={item === discoverType ? 'page' : undefined} className={item === discoverType ? solid : plain} href={`#/discover/${item.toLowerCase()}`}>{item}</a>)}</nav>
      <div className="grid gap-5 lg:grid-cols-[232px_minmax(0,1fr)]">
        <aside className={`${panel} ${filterOpen ? 'block' : 'hidden'} p-5 lg:block lg:self-start`} id="web-filters"><h2 className="mb-4 text-xl font-bold">Filters</h2>{filterControl}</aside>
        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2"><button className={`${plain} lg:hidden`} aria-expanded={filterOpen} aria-controls="web-filters" onClick={() => setFilterOpen(!filterOpen)}>{filterOpen ? 'Hide filters' : 'Filters'}</button><p className="mr-auto font-semibold" aria-live="polite">{result.length} {result.length === 1 ? 'result' : 'results'}{query ? ` for “${query}”` : ''}</p>
            <label className="flex items-center gap-2">Sort <select className={field} value={sort} onChange={(e) => setSort(e.target.value)}><option value="nearest">Nearest</option><option value="soon">Soonest event</option><option value="name">Name A–Z</option></select></label>
            <div className="inline-flex gap-1 rounded-xl border border-web-line bg-white p-1"><button className={map ? button : solid} aria-pressed={!map} onClick={() => setMap(false)}>List</button><button className={map ? solid : button} aria-pressed={map} onClick={() => setMap(true)}>Map</button></div>
          </div>
          {map ? <div className="grid grid-cols-2 gap-4"><div className="max-h-[420px] space-y-2 overflow-y-auto p-0.5 pr-2" aria-label="Map results">{result.map(({ n, i }) => <article className={`${panel} p-3 ${mapActive === i ? 'border-web-teal!' : ''}`} key={i}><button className="block min-h-11 w-full rounded text-left font-bold hover:text-web-teal" onClick={() => setMapActive(i)}>{resultTitle(i)}</button><p>{n.area} · {n.distance}</p><a className={`${link} inline-flex min-h-11 items-center`} href={resultAction(i)}>View details</a></article>)}{!result.length && <p>No matches. Try changing the filters.</p>}</div><MapPanel ngos={ngos} results={result.map(({ i }) => i)} active={mapActive} select={setMapActive}/></div> :
          result.length ? <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">{result.map(({ n, i }) => <article key={n.name} className={`${panel} flex min-w-0 flex-col overflow-hidden hover:border-web-teal focus-within:border-web-teal`}><a href={`#/ngo/${i}`} className="block"><Photo ngo={n} index={i}/><div className="p-3.5 pb-1"><span className="mb-1 block text-sm font-semibold text-web-teal">{n.category} · {n.name}</span><h2 className="font-display text-xl leading-tight font-semibold hover:text-web-teal">{resultTitle(i)}</h2></div></a><div className="flex flex-1 flex-col px-3.5 pb-3.5"><p className="my-2">{n.area} · {n.distance}</p><div className="mb-3 flex flex-wrap items-center gap-2">{badge}<span className="rounded-full bg-web-amber px-2 py-1 text-sm font-semibold">{discoverType === 'Events' ? '2 hrs' : discoverType === 'Needs' ? 'Resources' : n.effort}</span></div><div className="mt-auto flex flex-wrap gap-2"><a className={plain} href={`#/ngo/${i}`}>View NGO</a>{discoverType === 'Causes' ? <button className={solid} onClick={() => gift(i)}>Give ₹5</button> : discoverType !== 'NGOs' && <a className={solid} href={resultAction(i)}>{discoverType === 'Events' ? 'Join' : 'Offer help'}</a>}</div></div></article>)}</div> : <div className={`${panel} p-6`}>No matches. Try changing the filters or search terms.</div>}
        </section>
      </div>
    </>
    if (page === 'volunteer') return <><Title kicker="Give your time" title={t('Volunteer nearby', 'पास में स्वयंसेवा करें')} text="Pick a two-hour event, reserve your group’s places, and get a demo pass."/>
      <div className={grid}><section className="col-span-8"><h2 className={`${h2} mb-4`}>Upcoming events</h2><div className="grid grid-cols-2 gap-3">{ngos.map((_, i) => eventCard(i))}</div></section>
      <aside className={`${panel} col-span-4 self-start p-5`}><h2 className={h2}>Your bookings</h2>{bookings.length ? <div className="mt-3 divide-y divide-web-line">{bookings.map((b) => <button key={b.id} className="flex min-h-11 w-full justify-between gap-2 py-3 text-left font-semibold hover:text-web-teal" onClick={() => setDialog({ type: 'pass', booking: b, slot: b.slot ?? 0 })}>{ngos[b.ngo].event}<span className="text-web-muted">{b.completed ? 'Complete' : 'Pass'}</span></button>)}</div> : <p className="mt-2 text-web-muted">No bookings yet. Choose an event to get started.</p>}</aside></div></>
    if (page === 'ngo' && ngos[index]) {
      const n = ngos[index]
      return <div className={grid}>
        <div className="col-span-8 space-y-7"><div><div className={`mb-4 grid size-16 place-items-center rounded-2xl ${category[index]}`}><Icon name={n.icon} size={32}/></div><Title kicker={`${n.category} · ${n.area}`} title={n.name} text={n.description}/><a href="#/verify" className="inline-flex min-h-11 items-center rounded-full hover:ring-2 hover:ring-web-teal">{badge}</a></div>
          <section><h2 className={`${h2} mb-3`}>Recent proof</h2><div className="grid grid-cols-3 gap-3">{n.proof.map((item, i) => <div key={item}>{proof(index, i)}</div>)}</div></section>
          <section id="ngo-events" className="scroll-mt-36"><h2 className={`${h2} mb-3`}>Upcoming events</h2>{eventCard(index)}</section>
          <section className={`${panel} p-5`}><h2 className={h2}>Resource needs</h2><a className={`${link} inline-flex min-h-11 items-center gap-2`} href={`#/need/${index}`}>{needItems[index]} <Icon name="arrow" size={16}/></a></section>
          <section className={`${panel} p-5`}><h2 className={`${h2} mb-2`}>Registration details</h2><dl className="grid grid-cols-2 gap-2"><dt>Registration reference</dt><dd className="font-semibold">DEMO-KA-00{index + 1}</dd><dt>Registered location</dt><dd className="font-semibold">Bengaluru, Karnataka</dd></dl><p className="mt-2 text-web-muted">Sample registration details for this prototype.</p></section>
        </div>
        <aside className={`${panel} col-span-4 self-start p-5 lg:sticky lg:top-24`}><h2 className={h2}>What your gift does</h2><dl className="my-3 divide-y divide-web-line">{n.gifts.map((item, i) => <div key={item} className="flex gap-3 py-3"><dt className="w-12 shrink-0 font-bold text-web-teal">{money([5, 50, 500][i])}</dt><dd>{item}</dd></div>)}</dl><button className={`${solid} mb-2 w-full`} onClick={() => gift(index)}>Give ₹5</button><a className={`${plain} mb-2 w-full`} href={`#/event/${index}`}>Volunteer</a><a className={`${plain} w-full`} href={`#/need/${index}`}>Offer help</a></aside>
      </div>
    }
    if (page === 'event' && ngos[index]) {
      const n = ngos[index]
      return <><Title kicker={n.name} title={n.event} text={`${date(offsetDay(n.days))} · ${n.area}, Bengaluru`}/><div className={grid}><div className="col-span-8 space-y-4"><section className={`${panel} p-5`}><h2 className={`${h2} mb-3`}>Event details</h2><p>Spend two hours with {n.name} and a small group of local volunteers.</p><p className="mt-2"><strong>Coordinator:</strong> {n.coordinator}</p><p className="mt-2"><strong>What to bring:</strong> Water, comfortable shoes, and a charged phone.</p></section><section className={`${panel} p-5`}><h2 className={`${h2} mb-3`}>Safety and logistics checklist</h2><ul className="space-y-3">{[`Meet at the ${n.point.toLowerCase()}.`, 'Stay with your group and follow the coordinator’s instructions.', 'Tell the coordinator before leaving early.'].map((text) => <li className="flex items-start gap-2" key={text}><Icon name="check" size={19}/>{text}</li>)}</ul></section></div><aside className="col-span-4"><BookingForm key={index} ngo={n} index={index} free={free} book={book}/></aside></div></>
    }
    if (page === 'receipt') {
      const r = allReceipts.find((item) => item.id === key)
      if (r) return <><Title kicker={`Impact receipt · ${r.id}`} title={`${money(r.amount)} to ${ngos[r.ngo].name}`} text={`Received ${date(r.dates[0])} · Demo gift`}/><div className={grid}>
        <section className={`${panel} col-span-7 self-start p-6`}><h2 className={h2}>Receipt details</h2><p className="my-3">Gift {money(r.amount)} · Platform tip {money(r.tip)} · Payment fee ₹0</p><h3 className="mt-5 mb-3 text-lg font-bold">Where your gift went</h3><ol className="mb-5 divide-y divide-web-line">{['Received', 'Pooled', 'Used', 'Proof added'].map((item, i) => <li key={item} className="flex items-center justify-between gap-3 py-3"><span className="inline-flex items-center gap-2 font-semibold"><span className={`grid size-8 place-items-center rounded-full ${r.dates[i] ? 'bg-[#e8f1e8] text-[#375f40]' : 'bg-honey text-[#704514]'}`}>{r.dates[i] ? <Icon name={i === 3 ? 'heart' : 'check'} size={16}/> : '·'}</span>{item}</span><span className={r.dates[i] ? 'text-web-ink' : 'font-semibold text-[#704514]'}>{r.dates[i] ? date(r.dates[i]) : 'Pending'}</span></li>)}</ol><button className={solid} onClick={() => pdf(r, ngos[r.ngo])}><Icon name="download"/> Download PDF</button></section>
        <div className="col-span-5 space-y-4"><figure className={`${panel} overflow-hidden`}><Photo ngo={ngos[r.ngo]} index={r.ngo}/><figcaption className="p-4"><p className="font-bold">Proof photo placeholder</p><p className="text-web-muted">{r.dates[3] ? ngos[r.ngo].proof[0] : 'The NGO hasn’t added proof yet.'}</p></figcaption></figure><ReceiptShare key={r.id} receipt={r} ngo={ngos[r.ngo]}/></div>
      </div></>
    }
    if (page === 'impact') return <><Title kicker="Your neighbourhood footprint" title={t('Impact ledger', 'असर का लेखा')} text="See how your gifts and your time add up. This ledger includes sample activity."/>
      <div className="mb-6 grid grid-cols-4 gap-4">{stat('Total given', money(allReceipts.reduce((s, r) => s + r.amount, 0)))}{stat('Gifts', allReceipts.length)}{stat('NGOs supported', new Set(allReceipts.map((r) => r.ngo)).size)}{stat('Hours volunteered', bookings.filter((b) => b.completed).length * 2)}</div>
      <section className={`${panel} overflow-hidden`}><div className="flex flex-wrap items-end gap-3 p-4"><h2 className={`${h2} mr-auto self-center`}>Receipts</h2><label>Status<select className={`${field} mt-1`} value={ledgerStatus} onChange={(e) => { setLedgerStatus(e.target.value); setLedgerPage(1) }}><option value="">All statuses</option><option value="proof">Proof added</option><option value="waiting">Awaiting proof</option></select></label><label>NGO<select className={`${field} mt-1`} value={ledgerNgo} onChange={(e) => { setLedgerNgo(e.target.value); setLedgerPage(1) }}><option value="">All NGOs</option>{ngos.map((n, i) => <option key={n.name} value={i}>{n.name}</option>)}</select></label><label>Sort<select className={`${field} mt-1`} value={ledgerSort} onChange={(e) => { setLedgerSort(e.target.value); setLedgerPage(1) }}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="amount">Highest gift</option></select></label><button className={plain} onClick={() => save('heartly-impact.csv', ['Receipt,NGO,Amount INR,Status', ...visibleReceipts.map((r) => `${r.id},"${ngos[r.ngo].name}",${r.amount},${r.dates.length === 4 ? 'Proof added' : 'Awaiting proof'}`)].join('\n'), 'text/csv;charset=utf-8')}><Icon name="download"/> Export</button></div>
      <div className="overflow-x-auto"><table className="w-full text-left"><thead className="bg-web-mint"><tr>{['Receipt', 'NGO', 'Date', 'Amount', 'Status'].map((h) => <th className="px-4 py-3 font-semibold" key={h} scope="col">{h}</th>)}</tr></thead><tbody>{visibleReceipts.slice((current - 1) * 3, current * 3).map((r) => <tr key={r.id} className="border-b border-web-line hover:bg-web-paper"><td className="px-4"><a className={`${link} inline-flex min-h-11 items-center`} href={`#/receipt/${r.id}`}>{r.id}</a></td><td className="p-4">{ngos[r.ngo].name}</td><td className="p-4">{date(r.dates[0])}</td><td className="p-4 font-semibold">{money(r.amount)}</td><td className="p-4">{r.dates.length === 4 ? 'Proof added' : r.dates.length > 1 ? 'Pooled' : 'Received'}</td></tr>)}{!visibleReceipts.length && <tr><td colSpan={5} className="p-4">No receipts match these filters.</td></tr>}</tbody></table></div>
      <div className="flex items-center justify-end gap-3 p-4"><p className="mr-auto text-web-muted" aria-live="polite">{visibleReceipts.length} receipts · Page {current} of {pages}</p><button className={plain} disabled={current === 1} onClick={() => setLedgerPage(current - 1)}>Previous</button><button className={plain} disabled={current === pages} onClick={() => setLedgerPage(current + 1)}>Next</button></div></section></>
    if (page === 'ngo-dashboard') {
      const tab = sections.find((s) => s.toLowerCase() === key) ?? 'Dashboard'
      const tasks = ['Add a photo from the reading circle', 'Post the community lunch update', 'Upload the sapling care attendance proof']
      const eventTable = <div className={`${panel} overflow-x-auto`}><table className="w-full text-left"><thead className="bg-web-mint"><tr>{['Event', 'Date', 'Spots left'].map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead><tbody>{ngos.map((n, i) => <tr key={n.name} className="border-b border-web-line last:border-0 hover:bg-web-paper"><td className="px-3"><a className={`${link} inline-flex min-h-11 items-center`} href={`#/event/${i}`}>{n.event}</a></td><td className="p-3">{date(offsetDay(n.days))}</td><td className="p-3">{free(i, 0) + free(i, 1)}</td></tr>)}</tbody></table></div>
      const taskList = <ul className={`${panel} divide-y divide-web-line`}>{tasks.map((task) => <li className="flex flex-wrap items-center justify-between gap-2 p-3" key={task}><span>{task}</span><button className={plain} onClick={() => setProofDone((prev) => prev.includes(task) ? prev.filter((item) => item !== task) : [...prev, task])}>{proofDone.includes(task) ? 'Undo completed' : 'Mark complete'}</button></li>)}</ul>
      return <div className={grid}><aside className={`${panel} col-span-3 self-start p-3`}><h2 className="px-3 py-2 font-bold">NGO workspace</h2><nav aria-label="NGO dashboard sections" className="grid gap-1">{sections.map((s) => <a key={s} href={`#/ngo-dashboard/${s.toLowerCase()}`} aria-current={tab === s ? 'page' : undefined} className={`flex min-h-11 items-center rounded-xl px-3 font-semibold hover:bg-web-mint ${tab === s ? 'bg-web-mint text-web-deep' : 'text-web-muted'}`}>{s}</a>)}</nav></aside>
        <section className="col-span-9 min-w-0"><Title kicker="NGO portal · Demo workspace" title={tab === 'Dashboard' ? 'NGO dashboard' : tab} text="A sample workspace for local events, donations, and proof updates."/>
          {tab === 'Dashboard' && <div className="mb-6 grid grid-cols-3 gap-3">{stat('Upcoming events', ngos.length)}{stat('Volunteer places booked', bookings.reduce((sum, b) => sum + b.size, 0))}{stat('Proof due', tasks.length - proofDone.length)}</div>}
          <WorkspaceActions key={tab} tab={tab} state={work} ngos={ngos} bookings={bookings} receipts={allReceipts} complete={completeBooking}/>
          {['Dashboard', 'Events'].includes(tab) && <section className="mb-6"><h2 className={`${h2} mb-3`}>Upcoming events</h2>{eventTable}</section>}
          {['Dashboard', 'Proof'].includes(tab) && <section><h2 className={`${h2} mb-3`}>Proof due</h2>{taskList}</section>}
          {tab === 'Volunteers' && <a className={plain} href="#/volunteer">Browse volunteer events</a>}
          {tab === 'Donations' && <div className="space-y-3">{stat('Total demo donations', money(allReceipts.reduce((sum, r) => sum + r.amount, 0)))}<a className={plain} href="#/impact">View donation ledger</a></div>}
        </section></div>
    }
    return <><Title kicker="Heartly" title="Page not found"/><a href="#/home" className={solid}>Back to home</a></>
  }

  const crumbs: [string, string][] = [['Home', 'home']]
  if (page === 'ngo' || page === 'verify') crumbs.push(['Discover', 'discover'])
  if (page === 'event') crumbs.push(['Volunteer', 'volunteer'])
  if (page === 'receipt') crumbs.push(['Impact', 'impact'])
  const currentCrumb: Record<string, string> = { discover: 'Discover', volunteer: 'Volunteer', impact: 'Impact', ngo: ngos[index]?.name, event: ngos[index]?.event, need: 'Resource need', 'for-ngos': 'For NGOs', receipt: 'Receipt', verify: 'Verification', 'ngo-dashboard': sections.find((s) => s.toLowerCase() === key && s !== 'Dashboard') ?? 'NGO dashboard' }
  const pass = dialog?.type === 'pass' ? bookings.find((b) => b.id === dialog.booking.id) ?? dialog.booking : undefined

  return <div className="flex min-h-dvh flex-col bg-web-paper font-web text-base text-web-ink" lang={hi ? 'hi' : 'en-IN'}>
    <header className="sticky top-0 z-40 border-b border-web-line bg-web-paper">
      <div className={`${shell} flex min-h-[72px] flex-wrap items-center gap-x-3 gap-y-1 py-2 lg:flex-nowrap lg:gap-x-4`}>
        <Logo/>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-0.5">{[['discover', t('Discover', 'खोजें')], ['home/how-it-works', t('How it works','यह कैसे काम करता है')], ['for-ngos', t('For NGOs','संस्थाओं के लिए')], ['impact', t('Impact', 'असर')], ['home/about', t('About','परिचय')]].map(([path, title]) => <a key={path} href={`#/${path}`} aria-current={active === path ? 'page' : undefined} className={`flex min-h-11 items-center rounded-full px-2.5 font-semibold hover:bg-web-mint ${active === path ? 'bg-web-mint text-web-deep' : 'text-web-ink'}`}>{title}</a>)}</nav>
        <button onClick={() => setDialog({ type: 'search' })} className="ml-auto grid size-11 shrink-0 place-items-center rounded-full text-brand-dark hover:bg-blush" aria-label="Search Heartly"><Icon name="search"/></button>
        <div className="flex shrink-0 items-center gap-1" aria-label="Language"><button className={`${button} px-2.5! ${!hi ? 'bg-web-mint text-web-deep' : 'hover:bg-web-mint'}`} aria-pressed={!hi} onClick={() => setHi(false)}>EN</button><span aria-hidden="true">/</span><button lang="hi" className={`${button} px-2.5! ${hi ? 'bg-web-mint text-web-deep' : 'hover:bg-web-mint'}`} aria-pressed={hi} onClick={() => setHi(true)}>हिं</button></div>
        <button className={`${plain} shrink-0`} onClick={() => setDialog({ type: 'signin' })}>{signedIn ? t('Demo account', 'डेमो खाता') : t('Sign in', 'साइन इन')}</button>
        <button className={`${webPrimary} shrink-0`} onClick={() => gift(page === 'ngo' && ngos[index] ? index : 0)}>{t('Give ₹5', '₹5 दें')}</button>
      </div>
    </header>
    <main ref={main} tabIndex={-1} className={`${shell} flex-1 outline-none ${page === 'home' ? '' : 'pt-5 pb-12'}`}>
      {page !== 'home' && <nav aria-label="Breadcrumb" className="mb-5"><ol className="flex flex-wrap items-center gap-2 text-web-muted">{crumbs.map(([label, url]) => <li key={url} className="flex items-center gap-2"><a className={`${link} inline-flex min-h-11 items-center`} href={`#/${url}`}>{label}</a><span aria-hidden="true">/</span></li>)}<li aria-current="page" className="font-medium">{currentCrumb[page] ?? 'Page'}</li></ol></nav>}
      {content()}
    </main>
    <footer className="border-t border-web-line bg-web-mint"><div className={`${shell} flex flex-wrap items-center justify-between gap-4 py-6`}><div><Logo/><p className="mt-1 text-web-muted">Bengaluru · Mock prototype</p></div><nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
      <a className={`${link} inline-flex min-h-11 items-center`} href="#/home/about">About</a><a className={`${link} inline-flex min-h-11 items-center`} href="#/verify">How we verify</a><a className={`${link} inline-flex min-h-11 items-center`} href="#/for-ngos">For NGOs</a><button className={`${link} min-h-11`} onClick={() => note('Privacy', 'This prototype stores changes only for the current session. It has no payment connection or real account services. Share previews hide name and amount by default.')}>Privacy</button><button className={`${link} min-h-11`} onClick={() => note('Contact', 'Heartly is a demo, so there is no monitored inbox. For an event, the mock coordinator is shown on the event detail page.')}>Contact</button>
    </nav></div></footer>
    {dialog && <Popup key={dialog.type} title={dialog.type === 'gift' ? 'Make a gift' : dialog.type === 'pass' ? 'Your volunteer pass' : dialog.type === 'signin' ? 'Heartly demo account' : dialog.type === 'note' ? dialog.title : 'Search Heartly'} close={() => setDialog(null)}>
      {dialog.type === 'search' && <form role="search" className="grid gap-3" onSubmit={e => { e.preventDefault(); setQuery(search.trim()); nav('discover') }}><label>Search causes, NGOs or areas<input autoFocus className={`${field} mt-1`} value={search} onChange={e => setSearch(e.target.value)}/></label><button className={solid}>Search</button></form>}
      {dialog.type === 'gift' && <Gift initial={dialog.ngo} ngos={ngos} add={addReceipt} onReceipt={(id) => nav(`receipt/${id}`)}/>}
      {dialog.type === 'note' && <p className="text-web-muted">{dialog.text}</p>}
      {dialog.type === 'signin' && <><p className="mb-4 text-web-muted">Try a session-only demo account. No password, email, or real account is needed.</p><button className={solid} onClick={() => { setSignedIn(!signedIn); setDialog(null) }}>{signedIn ? 'Sign out of demo' : 'Continue as demo user'}</button></>}
      {dialog.type === 'pass' && pass && <div className="space-y-3"><div className="rounded-2xl bg-web-mint p-4 text-center"><p className="text-lg font-bold">{ngos[pass.ngo].event}</p><p>{date(offsetDay(ngos[pass.ngo].days))} · {slotsOf(ngos[pass.ngo])[dialog.slot]}</p><p>{pass.size} booked · {pass.id}</p><img src={`${import.meta.env.BASE_URL}heartly-demo-qr.svg`} alt="Scannable QR containing demo text, not a real check-in code" className="mx-auto my-3 size-32"/><p>{pass.completed ? 'Completed in this demo' : 'Confirmed · Demo pass'}</p></div>
        <button className={`${solid} w-full`} onClick={() => {
          const n = ngos[pass.ngo]; const ymd = dateInput(offsetDay(n.days)).replaceAll('-', '')
          const times = dialog.slot ? ['150000', '170000'] : [['100000', '120000'], ['090000', '110000'], ['080000', '100000'], ['073000', '093000']][pass.ngo]
          save(`${pass.id}.ics`, ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Heartly//Demo Calendar//EN', 'BEGIN:VEVENT', `UID:${pass.id}@heartly.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}`, `DTSTART;TZID=Asia/Kolkata:${ymd}T${times[0]}`, `DTEND;TZID=Asia/Kolkata:${ymd}T${times[1]}`, `SUMMARY:${n.event} (Heartly demo)`, `LOCATION:${n.area}\\, Bengaluru`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'), 'text/calendar;charset=utf-8')
        }}><Icon name="calendar"/> Add to calendar</button>
        {!pass.completed ? <button className={`${plain} w-full`} onClick={() => completeBooking(pass.id)}>Simulate check-in · record 2 hours</button> : <><button className={`${plain} w-full`} onClick={() => savePdf(`heartly-certificate-${pass.id}.pdf`, ['Heartly - Demo volunteer certificate', '2 volunteer hours recorded', ngos[pass.ngo].event, pass.id])}>Download demo certificate</button><a className={`${plain} w-full`} href="#/impact">See hours in Impact</a></>}
      </div>}
    </Popup>}
  </div>
}
