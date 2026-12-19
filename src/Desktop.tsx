import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Booking, Ngo, Receipt } from './App'

type Props = { ngos: Ngo[]; receipts: Receipt[]; bookings: Booking[]; addReceipt: (receipt: Receipt) => void; addBooking: (booking: Booking) => void; completeBooking: (id: string) => void }
type DialogState = { type: 'gift'; ngo: number } | { type: 'pass'; booking: Booking; slot: number } | { type: 'note'; title: string; text: string } | { type: 'signin' }
const shell = 'mx-auto w-full max-w-[1200px] px-6 xl:px-0'
const grid = 'grid grid-cols-12 gap-5 lg:gap-6'
const panel = 'rounded-2xl border border-web-line bg-white'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-base leading-tight font-semibold focus-visible:outline-web-teal disabled:cursor-not-allowed disabled:opacity-55'
const solid = `${button} bg-web-teal text-white enabled:hover:bg-web-deep`
const plain = `${button} border border-web-line bg-white text-web-deep hover:bg-web-mint`
const field = 'min-h-11 w-full rounded-xl border border-web-line bg-white px-3 py-2 text-base text-web-ink hover:border-web-teal focus:border-web-teal'
const eyebrow = 'text-sm font-bold tracking-[.14em] text-web-teal uppercase'
const link = 'font-semibold text-web-teal underline-offset-4 hover:underline'
const h2 = 'text-[25px] leading-tight font-bold tracking-tight'
const category = ['bg-[#fae5ec] text-[#9d304e]', 'bg-[#fff0d4] text-[#865116]', 'bg-[#eee5fa] text-[#69388e]', 'bg-[#f6dedb] text-[#843e36]']
const sections = ['Dashboard', 'Events', 'Volunteers', 'Donations', 'Proof']
const tiers = [['01', 'Registration checked', 'We review registration and confirm the NGO is a real organisation.'], ['02', 'Local team verified', 'We verify the local coordinator and where activities take place.'], ['03', 'Proof added', 'The organisation shares dated updates showing how gifts and time were used.']]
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
  heart: <path d="M12 21 4 13a5 5 0 1 1 8-6 5 5 0 1 1 8 6Z"/>, photo: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-4 3 3 4-5 5 6"/></>,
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
  return <a href="#/home" aria-label="Handful home" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-[25px] font-extrabold tracking-[-.055em] text-web-deep hover:text-web-teal"><span className="grid size-9 place-items-center rounded-[11px] bg-web-teal text-white"><Icon name="hand" size={22}/></span>Handful<span className="-ml-1 text-web-teal">.</span></a>
}
function Illustration() {
  return <svg aria-hidden="true" viewBox="0 0 520 310" className="block w-full rounded-[26px]">
    <defs><pattern id="web-art-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="#bf6b80" strokeOpacity=".22"/></pattern></defs>
    <rect width="520" height="310" rx="26" fill="#f9e3e7"/><rect width="520" height="310" rx="26" fill="url(#web-art-grid)"/>
    <circle cx="263" cy="152" r="109" fill="#fff2ec"/><circle cx="263" cy="152" r="122" fill="none" stroke="#bb6378" strokeDasharray="4 6"/>
    <path d="M260 124c-20-34-61-27-61 4 0 29 61 60 61 60s61-31 61-60c0-31-41-38-61-4Z" fill="#f8cb6f" stroke="#674b20" strokeWidth="2"/>
    <path d="M214 130q2-13 13-15" fill="none" stroke="#fff2c7" strokeWidth="4" strokeLinecap="round"/>
    <path d="M0 238h113l42-18 32-36c7-8 18-10 28-7l36 12c9 3 12 10 9 16-3 6-9 8-16 7l-27-5-12 11 21 12 52-17c11-4 18 1 21 7 2 6-1 12-6 15l-63 30c-8 4-18 5-27 3l-51-13L0 286Z" fill="#f0ab82" stroke="#713f2f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="m0 222 121 4 7 42-128 36Z" fill="var(--color-brand)"/><path d="m112 228 8 43" stroke="#ffebe8" strokeWidth="2"/>
    <path d="M520 69H407l-42 18-32 36c-7 8-18 10-28 7l-36-12c-9-3-12-10-9-16 3-6 9-8 16-7l27 5 12-11-21-12-52 17c-11 4-18-1-21-7-2-6 1-12 6-15l63-30c8-4 18-5 27-3l51 13 152-16Z" fill="#a9614d" stroke="#673827" strokeWidth="2" strokeLinejoin="round"/>
    <path d="m520 85-121-4-7-42L520 3Z" fill="var(--color-brand-dark)"/><path d="m408 79-8-43" stroke="#ffebe8" strokeWidth="2"/>
    <g fill="var(--color-brand)"><path d="M151 93q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Zm221 80q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Z"/><circle cx="123" cy="153" r="4"/><circle cx="394" cy="154" r="4"/><circle cx="348" cy="230" r="3"/></g>
    <path d="M81 74h21m-10-10v20m315 160h21m-10-10v20" stroke="#9e671d" strokeWidth="2" strokeLinecap="round"/>
  </svg>
}
function Photo({ ngo, index, className = '' }: { ngo: Ngo; index: number; className?: string }) {
  return <div className={`relative grid h-28 place-content-center overflow-hidden ${category[index]} ${className}`}><svg aria-hidden="true" viewBox="0 0 280 112" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-25"><path d="M-10 107 74 41l35 26 57-50 124 90M-10 125 74 59l35 26 57-50 124 90" fill="none" stroke="currentColor"/><circle cx="215" cy="27" r="13" fill="none" stroke="currentColor"/></svg><span className="relative grid size-12 place-items-center rounded-2xl bg-white/75"><Icon name={ngo.icon} size={25}/></span></div>
}
function Title({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return <div className="mb-7"><p className={eyebrow}>{kicker}</p><h1 className="mt-2 text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.06] font-extrabold tracking-[-.055em]">{title}</h1>{text && <p className="mt-3 max-w-[62ch] text-lg text-web-muted">{text}</p>}</div>
}
function Popup({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close() }, [])
  return <dialog ref={ref} aria-labelledby="handful-dialog" onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[480px] overflow-auto rounded-[24px] border border-web-line bg-web-paper text-web-ink shadow-xl backdrop:bg-web-ink/55">
    <div className="p-6"><div className="mb-4 flex items-center justify-between gap-3"><h2 id="handful-dialog" className={h2}>{title}</h2><button className={`${plain} px-3`} aria-label="Close dialog" onClick={close}><Icon name="close"/></button></div>{children}</div>
  </dialog>
}
function save(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function pdf(receipt: Receipt, ngo: Ngo) {
  const rows = ['Handful - Impact receipt', `Receipt: ${receipt.id}`, `NGO: ${ngo.name}`, `Gift: INR ${receipt.amount}  |  Tip: INR ${receipt.tip}`, ...['Received', 'Pooled', 'Used', 'Proof added'].map((s, i) => `${s}: ${receipt.dates[i] ? date(receipt.dates[i]) : 'Pending'}`), 'Demo receipt - no money was transferred.']
  const stream = `BT /F1 15 Tf 54 780 Td 25 TL ${rows.map((s, i) => `${i ? 'T* ' : ''}(${safePdf(s)}) Tj`).join('\n')} ET`
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`]
  let file = '%PDF-1.4\n'; const offsets = [0]
  objects.forEach((body, i) => { offsets.push(file.length); file += `${i + 1} 0 obj\n${body}\nendobj\n` })
  const start = file.length
  file += `xref\n0 ${offsets.length}\n0000000000 65535 f \n${offsets.slice(1).map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`
  save(`${receipt.id}.pdf`, file, 'application/pdf')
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
  if (stage === 2 && result) return <div><div className="mb-4 rounded-2xl bg-web-mint p-4"><p className="flex items-center gap-2 text-lg font-bold"><Icon name="check"/> Gift received</p><p className="mt-2">{money(result.amount)} for {ngos[result.ngo].name}. No money was transferred.</p></div><button className={`${solid} w-full`} onClick={() => onReceipt(result.id)}>View impact receipt <Icon name="arrow"/></button></div>
  if (stage === 1) return <div className="space-y-4">
    <p className="text-web-muted">{money(amount + (tip ? 5 : 0))} total · {ngos[ngo].name}</p>
    {upi === 'Scan QR' ? <div className="rounded-2xl bg-web-mint p-4 text-center"><img src="/handful-demo-qr.svg" alt="Scannable QR containing a demo-only message" className="mx-auto size-36"/><p className="mt-2">This code contains demo text only. It cannot move money.</p></div> : <p className="rounded-2xl bg-web-mint p-4">This simulates approval in {upi}. No app will open and no PIN is needed.</p>}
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
  const text = `${name ? 'Demo giver' : 'A Handful neighbour'} supported ${ngo.name}${amount ? ` with ${money(receipt.amount)}` : ''}.`
  return <section className={`${panel} p-5`}><h2 className={h2}>Share</h2><div className="my-3 rounded-xl bg-web-mint p-4 text-web-deep"><p className="mb-1 font-bold">Handful.</p><p className="text-lg font-semibold">{text}</p></div>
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
  const main = useRef<HTMLElement>(null)
  const [page, key] = route.split('/')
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
    document.title = 'Handful — Small acts. Real impact.'
    const read = () => { setRoute(pathOf()); setDialog(null) }
    window.addEventListener('hashchange', read)
    return () => { document.title = previous; window.removeEventListener('hashchange', read) }
  }, [])
  useEffect(() => { window.scrollTo(0, 0); if (route !== 'home') main.current?.focus({ preventScroll: true }) }, [route])
  const active = ['ngo', 'discover', 'verify'].includes(page) ? 'discover' : ['event', 'volunteer'].includes(page) ? 'volunteer' : ['impact', 'receipt'].includes(page) ? 'impact' : ''
  const selectFilter = (name: 'distance' | 'cause' | 'mode' | 'date' | 'effort', value: string) => setFilters({ ...filters, [name]: value })
  const result = ngos.map((n, i) => ({ n, i })).filter(({ n, i }) =>
    (!query || `${n.name} ${n.area} ${n.category} ${n.event}`.toLowerCase().includes(query.toLowerCase())) &&
    (!filters.distance || parseFloat(n.distance) <= Number(filters.distance)) &&
    (!filters.cause || n.category === filters.cause) &&
    (!filters.mode || (filters.mode === 'time' ? free(i, 0) + free(i, 1) > 0 : n.gifts.length > 0)) &&
    (!filters.date || dateInput(offsetDay(n.days)) === filters.date) &&
    (!filters.effort || n.effort === filters.effort) &&
    (!filters.group || Math.max(free(i, 0), free(i, 1)) >= 5)
  ).sort((a, b) => sort === 'name' ? a.n.name.localeCompare(b.n.name) : sort === 'soon' ? a.n.days - b.n.days : parseFloat(a.n.distance) - parseFloat(b.n.distance))
  const visibleReceipts = allReceipts.filter((r) => (!ledgerNgo || r.ngo === Number(ledgerNgo)) && (!ledgerStatus || (ledgerStatus === 'proof' ? r.dates.length === 4 : r.dates.length < 4))).sort((a, b) => ledgerSort === 'amount' ? b.amount - a.amount : ledgerSort === 'oldest' ? +a.dates[0] - +b.dates[0] : +b.dates[0] - +a.dates[0])
  const pages = Math.max(1, Math.ceil(visibleReceipts.length / 3))
  const current = Math.min(ledgerPage, pages)

  const stat = (label: string, value: ReactNode) => <div key={label} className={`${panel} p-5`}><p className="text-web-muted">{label}</p><p className="mt-2 text-[32px] leading-tight font-extrabold tracking-tight text-web-deep">{value}</p></div>
  const badge = <span className="inline-flex items-center gap-1.5 rounded-full bg-web-mint px-2.5 py-1 text-sm font-semibold text-web-deep"><Icon name="shield" size={15}/> Verified</span>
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
      ['mode', 'Time or money', [['', 'Either'], ['time', 'Volunteer time'], ['money', 'Give money']]],
      ['effort', 'Effort', [['', 'Any effort'], ['2 hrs', '2 hours'], ['₹5+', '₹5+']]],
    ] as const).map(([name, label, options]) => <label key={name} className="block font-semibold">{label}<select className={`${field} mt-1`} value={filters[name]} onChange={(e) => selectFilter(name, e.target.value)}>{options.map(([value, display]) => <option key={value} value={value}>{display}</option>)}</select></label>)}
    <label className="block font-semibold">Event date<input className={`${field} mt-1`} type="date" value={filters.date} onChange={(e) => selectFilter('date', e.target.value)}/></label>
    <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-web-teal" checked={filters.group} onChange={(e) => setFilters({ ...filters, group: e.target.checked })}/> Group-friendly (5 spots)</label>
    <button className={`${plain} w-full`} onClick={() => { setFilters({ distance: '', cause: '', mode: '', date: '', effort: '', group: false }); setQuery(''); setSearch('') }}>Clear filters</button>
  </div>
  const verify = <section className="rounded-[24px] border border-web-line bg-web-mint p-6 lg:p-8"><p className={eyebrow}>Built on trust</p><h2 className={`${h2} mt-2`}>{t('Know who you’re helping.', 'जानें कि आप किसकी मदद कर रहे हैं।')}</h2><p className="mt-2 max-w-[66ch] text-web-muted">Verification is a set of checks, not a promise that every cause is the same. Here’s what each tier means.</p><div className="mt-5 grid grid-cols-3 gap-4">{tiers.map(([n, title, text]) => <div key={n} className="rounded-2xl border border-web-line bg-white p-4"><p className="mb-2 text-sm font-bold text-web-teal">TIER {n}</p><h3 className="font-bold">{title}</h3><p className="mt-1 text-web-muted">{text}</p></div>)}</div></section>

  function content() {
    if (page === 'home') return <>
      <section className={`${grid} items-center pt-8 pb-12 lg:pt-12 lg:pb-15`}>
        <div className="col-span-7 min-w-0"><span className="inline-flex items-center gap-2 rounded-full bg-web-mint px-3 py-1.5 text-sm font-bold text-web-deep"><Icon name="pin" size={16}/> {t('Bengaluru, India', 'बेंगलुरु, भारत')}</span>
          <h1 className="mt-5 text-[clamp(2.25rem,4.95vw,4.15rem)] leading-[1.035] font-extrabold tracking-[-.063em]">{t('Give ₹5.', '₹5 दें।')}<br/>{t('Show up for 2 hours.', 'दो घंटे साथ दें।')}<br/><span className="text-web-teal">{t('See what happened.', 'देखें क्या बदला।')}</span></h1>
          <p className="mt-5 max-w-[47ch] text-lg leading-relaxed text-web-muted">{t('Find a verified cause near you. Give a little, lend a hand, and see the good you helped make possible.', 'अपने पास एक सत्यापित संस्था खोजें। थोड़ा दान दें, मदद करें और उसका असर देखें।')}</p>
          <div className="mt-6 flex flex-wrap gap-3"><a className={solid} href="#/discover">{t('Explore near you', 'पास में खोजें')} <Icon name="arrow" size={18}/></a><a className={plain} href="#/ngo-dashboard">{t("I'm an NGO", 'मैं एक संस्था हूँ')}</a></div>
        </div>
        <figure className="col-span-5 self-center"><Illustration/><figcaption className="mt-3 flex items-center justify-center gap-2 text-base text-web-muted"><Icon name="heart" size={16}/> {t('Small acts. Real impact.', 'छोटे काम। असली असर।')}</figcaption></figure>
      </section>
      <section className="border-t border-web-line pt-7 pb-10"><div className="mb-4 flex items-end justify-between gap-3"><div><p className={eyebrow}>{t('Start here', 'यहाँ से शुरू करें')}</p><h2 className={`${h2} mt-1`}>{t('How it works', 'यह कैसे काम करता है')}</h2></div></div>
        <div className="grid grid-cols-3 gap-4 lg:gap-5">{[
          ['search', t('Find a verified cause', 'सत्यापित संस्था खोजें'), 'Start with causes doing real work in your neighbourhood.', 'discover'],
          ['hand', t('Give or volunteer', 'दान दें या समय दें'), 'Give from ₹5 or join a two-hour local event.', 'volunteer'],
          ['photo', t('See the proof', 'सबूत देखें'), 'Follow a dated receipt to see where your gift went.', 'impact'],
        ].map(([icon, title, text, url], i) => <a key={url} href={`#/${url}`} className={`${panel} flex flex-col gap-3 p-4 hover:border-web-teal hover:bg-web-mint lg:p-5`}><div className="flex justify-between"><span className="grid size-10 place-items-center rounded-xl bg-web-mint text-web-deep"><Icon name={icon}/></span><span className="text-sm font-bold text-web-teal">0{i + 1}</span></div><div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1 text-web-muted">{text}</p></div></a>)}</div>
      </section>
      <section className="pb-10"><div className="mb-4 flex items-end justify-between gap-3"><div><p className={eyebrow}>From the neighbourhood</p><h2 className={`${h2} mt-1`}>{t('Proof just added', 'नए सबूत')}</h2></div><a className={link} href="#/impact">View impact ledger</a></div><div className="grid grid-cols-3 gap-4 lg:gap-5">{[0, 1, 3].map((i) => <div key={i}>{proof(i)}</div>)}</div></section>
      <div className="pb-12">{verify}</div>
    </>
    if (page === 'verify') return <><Title kicker="Transparency" title="How we verify NGOs" text="All organisations and proof in this prototype are fictional. These tiers show how Handful would present its checks."/>{verify}</>
    if (page === 'discover') return <><Title kicker="Bengaluru · Local causes" title={t('Discover near you', 'पास में खोजें')} text="Find a verified NGO, make a small gift, or show up for a local event."/>
      <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className={`${panel} ${filterOpen ? 'block' : 'hidden'} p-5 lg:block lg:self-start`} id="web-filters"><h2 className="mb-4 text-xl font-bold">Filters</h2>{filterControl}</aside>
        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2"><button className={`${plain} lg:hidden`} aria-expanded={filterOpen} aria-controls="web-filters" onClick={() => setFilterOpen(!filterOpen)}>{filterOpen ? 'Hide filters' : 'Filters'}</button><p className="mr-auto font-semibold" aria-live="polite">{result.length} {result.length === 1 ? 'result' : 'results'}{query ? ` for “${query}”` : ''}</p>
            <label className="flex items-center gap-2">Sort <select className={field} value={sort} onChange={(e) => setSort(e.target.value)}><option value="nearest">Nearest</option><option value="soon">Soonest event</option><option value="name">Name A–Z</option></select></label>
            <div className="inline-flex gap-1 rounded-xl border border-web-line bg-white p-1"><button className={map ? button : solid} aria-pressed={!map} onClick={() => setMap(false)}>List</button><button className={map ? solid : button} aria-pressed={map} onClick={() => setMap(true)}>Map</button></div>
          </div>
          {map ? <div className="grid grid-cols-2 gap-4"><div className="max-h-[420px] space-y-2 overflow-y-auto p-0.5 pr-2" aria-label="Map results">{result.map(({ n, i }) => <article className={`${panel} p-3 ${mapActive === i ? 'border-web-teal!' : ''}`} key={i}><button className="block w-full rounded text-left font-bold hover:text-web-teal" onClick={() => setMapActive(i)}>{n.name}</button><p className="text-web-muted">{n.area} · {n.distance}</p><a className={`${link} inline-flex min-h-11 items-center`} href={`#/ngo/${i}`}>View NGO</a></article>)}{!result.length && <p>No matches. Try changing the filters.</p>}</div><MapPanel ngos={ngos} results={result.map(({ i }) => i)} active={mapActive} select={setMapActive}/></div> :
          result.length ? <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">{result.map(({ n, i }) => <article key={n.name} className={`${panel} flex min-w-0 flex-col overflow-hidden hover:border-web-teal focus-within:border-web-teal`}><a href={`#/ngo/${i}`} className="block"><Photo ngo={n} index={i}/><div className="p-3.5 pb-1"><span className="mb-1 block text-sm font-semibold text-web-teal">{n.category}</span><h2 className="text-lg leading-tight font-bold hover:text-web-teal">{n.name}</h2></div></a><div className="flex flex-1 flex-col px-3.5 pb-3.5"><p className="my-2 text-web-muted">{n.area} · {n.distance}</p><div className="mb-3 flex flex-wrap items-center gap-2">{badge}<span className="rounded-full bg-web-amber px-2 py-1 text-sm font-semibold">{n.effort}</span></div><div className="mt-auto flex flex-wrap gap-2"><button className={solid} onClick={() => gift(i)}>Give ₹5</button><a className={plain} href={`#/event/${i}`}>Events</a></div></div></article>)}</div> : <div className={`${panel} p-6`}>No matches. Try changing the filters or search terms.</div>}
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
          <section className={`${panel} p-5`}><h2 className={`${h2} mb-2`}>Registration details</h2><dl className="grid grid-cols-2 gap-2"><dt>Registration reference</dt><dd className="font-semibold">DEMO-KA-00{index + 1}</dd><dt>Registered location</dt><dd className="font-semibold">Bengaluru, Karnataka</dd></dl><p className="mt-2 text-web-muted">Sample registration details for this prototype.</p></section>
        </div>
        <aside className={`${panel} col-span-4 self-start p-5 lg:sticky lg:top-24`}><h2 className={h2}>What your gift does</h2><dl className="my-3 divide-y divide-web-line">{n.gifts.map((item, i) => <div key={item} className="flex gap-3 py-3"><dt className="w-12 shrink-0 font-bold text-web-teal">{money([5, 50, 500][i])}</dt><dd>{item}</dd></div>)}</dl><button className={`${solid} mb-2 w-full`} onClick={() => gift(index)}>Give ₹5</button><button className={`${plain} w-full`} onClick={() => document.getElementById('ngo-events')?.scrollIntoView()}>See events</button></aside>
      </div>
    }
    if (page === 'event' && ngos[index]) {
      const n = ngos[index]
      return <><Title kicker={n.name} title={n.event} text={`${date(offsetDay(n.days))} · ${n.area}, Bengaluru`}/><div className={grid}><div className="col-span-8 space-y-4"><section className={`${panel} p-5`}><h2 className={`${h2} mb-3`}>Event details</h2><p>Spend two hours with {n.name} and a small group of local volunteers.</p><p className="mt-2"><strong>Coordinator:</strong> {n.coordinator}</p><p className="mt-2"><strong>What to bring:</strong> Water, comfortable shoes, and a charged phone.</p></section><section className={`${panel} p-5`}><h2 className={`${h2} mb-3`}>Safety and logistics checklist</h2><ul className="space-y-3">{[`Meet at the ${n.point.toLowerCase()}.`, 'Stay with your group and follow the coordinator’s instructions.', 'Tell the coordinator before leaving early.'].map((text) => <li className="flex items-start gap-2" key={text}><Icon name="check" size={19}/>{text}</li>)}</ul></section></div><aside className="col-span-4"><BookingForm key={index} ngo={n} index={index} free={free} book={book}/></aside></div></>
    }
    if (page === 'receipt') {
      const r = allReceipts.find((item) => item.id === key)
      if (r) return <><Title kicker={`Impact receipt · ${r.id}`} title={`${money(r.amount)} to ${ngos[r.ngo].name}`} text={`Received ${date(r.dates[0])} · Demo gift`}/><div className={grid}>
        <section className={`${panel} col-span-7 self-start p-6`}><h2 className={h2}>Receipt details</h2><p className="my-3 text-web-muted">Gift {money(r.amount)} · Platform tip {money(r.tip)} · Payment fee ₹0</p><h3 className="mt-5 mb-3 text-lg font-bold">Where your gift went</h3><ol className="mb-5 divide-y divide-web-line">{['Received', 'Pooled', 'Used', 'Proof added'].map((item, i) => <li key={item} className="flex items-center justify-between gap-3 py-3"><span className="inline-flex items-center gap-2 font-semibold"><span className={`grid size-8 place-items-center rounded-full ${r.dates[i] ? 'bg-web-teal text-white' : 'bg-web-mint'}`}>{r.dates[i] ? <Icon name="check" size={16}/> : '·'}</span>{item}</span><span className="text-web-muted">{r.dates[i] ? date(r.dates[i]) : 'Pending'}</span></li>)}</ol><button className={solid} onClick={() => pdf(r, ngos[r.ngo])}><Icon name="download"/> Download PDF</button></section>
        <div className="col-span-5 space-y-4"><figure className={`${panel} overflow-hidden`}><Photo ngo={ngos[r.ngo]} index={r.ngo}/><figcaption className="p-4"><p className="font-bold">Proof photo placeholder</p><p className="text-web-muted">{r.dates[3] ? ngos[r.ngo].proof[0] : 'The NGO hasn’t added proof yet.'}</p></figcaption></figure><ReceiptShare key={r.id} receipt={r} ngo={ngos[r.ngo]}/></div>
      </div></>
    }
    if (page === 'impact') return <><Title kicker="Your neighbourhood footprint" title={t('Impact ledger', 'असर का लेखा')} text="See how your gifts and your time add up. This ledger includes sample activity."/>
      <div className="mb-6 grid grid-cols-4 gap-4">{stat('Total given', money(allReceipts.reduce((s, r) => s + r.amount, 0)))}{stat('Gifts', allReceipts.length)}{stat('NGOs supported', new Set(allReceipts.map((r) => r.ngo)).size)}{stat('Hours volunteered', bookings.filter((b) => b.completed).length * 2)}</div>
      <section className={`${panel} overflow-hidden`}><div className="flex flex-wrap items-end gap-3 p-4"><h2 className={`${h2} mr-auto self-center`}>Receipts</h2><label>Status<select className={`${field} mt-1`} value={ledgerStatus} onChange={(e) => { setLedgerStatus(e.target.value); setLedgerPage(1) }}><option value="">All statuses</option><option value="proof">Proof added</option><option value="waiting">Awaiting proof</option></select></label><label>NGO<select className={`${field} mt-1`} value={ledgerNgo} onChange={(e) => { setLedgerNgo(e.target.value); setLedgerPage(1) }}><option value="">All NGOs</option>{ngos.map((n, i) => <option key={n.name} value={i}>{n.name}</option>)}</select></label><label>Sort<select className={`${field} mt-1`} value={ledgerSort} onChange={(e) => { setLedgerSort(e.target.value); setLedgerPage(1) }}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="amount">Highest gift</option></select></label><button className={plain} onClick={() => save('handful-impact.csv', ['Receipt,NGO,Amount INR,Status', ...visibleReceipts.map((r) => `${r.id},"${ngos[r.ngo].name}",${r.amount},${r.dates.length === 4 ? 'Proof added' : 'Awaiting proof'}`)].join('\n'), 'text/csv;charset=utf-8')}><Icon name="download"/> Export</button></div>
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
          {['Dashboard', 'Events'].includes(tab) && <section className="mb-6"><h2 className={`${h2} mb-3`}>Upcoming events</h2>{eventTable}</section>}
          {['Dashboard', 'Proof'].includes(tab) && <section><h2 className={`${h2} mb-3`}>Proof due</h2>{taskList}</section>}
          {tab === 'Volunteers' && <div className={`${panel} p-4`}>{bookings.length ? <ul className="divide-y divide-web-line">{bookings.map((b) => <li className="py-3" key={b.id}>{ngos[b.ngo].event} · {b.size} booked · {b.completed ? 'Completed' : 'Upcoming'}</li>)}</ul> : <p>No volunteers booked in this session.</p>}<a className={`${link} mt-2 inline-flex min-h-11 items-center`} href="#/volunteer">Browse volunteer events</a></div>}
          {tab === 'Donations' && <div className="space-y-3">{stat('Total demo donations', money(allReceipts.reduce((sum, r) => sum + r.amount, 0)))}<a className={plain} href="#/impact">View donation ledger</a></div>}
        </section></div>
    }
    return <><Title kicker="Handful" title="Page not found"/><a href="#/home" className={solid}>Back to home</a></>
  }

  const crumbs: [string, string][] = [['Home', 'home']]
  if (page === 'ngo' || page === 'verify') crumbs.push(['Discover', 'discover'])
  if (page === 'event') crumbs.push(['Volunteer', 'volunteer'])
  if (page === 'receipt') crumbs.push(['Impact', 'impact'])
  const currentCrumb: Record<string, string> = { discover: 'Discover', volunteer: 'Volunteer', impact: 'Impact', ngo: ngos[index]?.name, event: ngos[index]?.event, receipt: 'Receipt', verify: 'Verification', 'ngo-dashboard': sections.find((s) => s.toLowerCase() === key && s !== 'Dashboard') ?? 'NGO dashboard' }
  const pass = dialog?.type === 'pass' ? bookings.find((b) => b.id === dialog.booking.id) ?? dialog.booking : undefined

  return <div className="flex min-h-dvh flex-col bg-web-paper font-web text-base text-web-ink" lang={hi ? 'hi' : 'en-IN'}>
    <header className="sticky top-0 z-40 border-b border-web-line bg-web-paper">
      <div className={`${shell} flex min-h-[72px] flex-wrap items-center gap-x-3 gap-y-1 py-2 lg:flex-nowrap lg:gap-x-4`}>
        <Logo/>
        <nav aria-label="Main navigation" className="flex items-center gap-1 lg:gap-2">{[['discover', t('Discover', 'खोजें')], ['volunteer', t('Volunteer', 'स्वयंसेवा')], ['impact', t('Impact', 'असर')]].map(([path, title]) => <a key={path} href={`#/${path}`} aria-current={active === path ? 'page' : undefined} className={`flex min-h-11 items-center rounded-lg px-2.5 font-semibold hover:bg-web-mint ${active === path ? 'bg-web-mint text-web-deep' : 'text-web-muted'}`}>{title}</a>)}</nav>
        <button className={`${solid} shrink-0`} onClick={() => gift(page === 'ngo' && ngos[index] ? index : 0)}>{t('Give ₹5', '₹5 दें')}</button>
        <form role="search" className="order-last flex min-w-0 flex-[1_1_100%] lg:order-none lg:flex-[1_1_130px] xl:ml-auto xl:max-w-[260px]" onSubmit={(e) => { e.preventDefault(); setQuery(search.trim()); nav('discover') }}><div className="flex w-full items-center rounded-xl border border-web-line bg-white focus-within:border-web-teal"><input aria-label={t('Search causes or areas', 'संस्था या इलाका खोजें')} className="min-h-11 min-w-0 flex-1 rounded-l-xl bg-transparent pl-3" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('Search causes or areas', 'संस्था या इलाका खोजें')}/><button className="grid size-11 shrink-0 place-items-center rounded-r-xl text-web-teal hover:bg-web-mint" aria-label="Submit search"><Icon name="search" size={18}/></button></div></form>
        <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0" aria-label="Language"><button className={`${button} px-2.5! ${!hi ? 'bg-web-mint text-web-deep' : 'hover:bg-web-mint'}`} aria-pressed={!hi} onClick={() => setHi(false)}>EN</button><span aria-hidden="true">/</span><button lang="hi" className={`${button} px-2.5! ${hi ? 'bg-web-mint text-web-deep' : 'hover:bg-web-mint'}`} aria-pressed={hi} onClick={() => setHi(true)}>हिं</button></div>
        <button className={`${plain} shrink-0`} onClick={() => setDialog({ type: 'signin' })}>{signedIn ? t('Demo account', 'डेमो खाता') : t('Sign in', 'साइन इन')}</button>
      </div>
    </header>
    <main ref={main} tabIndex={-1} className={`${shell} flex-1 outline-none ${page === 'home' ? '' : 'pt-5 pb-12'}`}>
      {page !== 'home' && <nav aria-label="Breadcrumb" className="mb-5"><ol className="flex flex-wrap items-center gap-2 text-web-muted">{crumbs.map(([label, url]) => <li key={url} className="flex items-center gap-2"><a className={`${link} inline-flex min-h-11 items-center`} href={`#/${url}`}>{label}</a><span aria-hidden="true">/</span></li>)}<li aria-current="page" className="font-medium">{currentCrumb[page] ?? 'Page'}</li></ol></nav>}
      {content()}
    </main>
    <footer className="border-t border-web-line bg-web-mint"><div className={`${shell} flex flex-wrap items-center justify-between gap-4 py-6`}><div><Logo/><p className="mt-1 text-web-muted">Bengaluru · Mock prototype</p></div><nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
      <button className={`${link} min-h-11`} onClick={() => note('About Handful', 'Handful helps neighbours find verified local causes, give or volunteer, and see the proof. This is a fictional prototype.')}>About</button><a className={`${link} inline-flex min-h-11 items-center`} href="#/verify">How we verify NGOs</a><a className={`${link} inline-flex min-h-11 items-center`} href="#/ngo-dashboard">For NGOs</a><button className={`${link} min-h-11`} onClick={() => note('Privacy', 'This prototype stores changes only for the current session. It has no payment connection or real account services. Share previews hide name and amount by default.')}>Privacy</button><button className={`${link} min-h-11`} onClick={() => note('Contact', 'Handful is a demo, so there is no monitored inbox. For an event, the mock coordinator is shown on the event detail page.')}>Contact</button>
    </nav></div></footer>
    {dialog && <Popup key={dialog.type} title={dialog.type === 'gift' ? 'Make a gift' : dialog.type === 'pass' ? 'Your volunteer pass' : dialog.type === 'signin' ? 'Handful demo account' : dialog.title} close={() => setDialog(null)}>
      {dialog.type === 'gift' && <Gift initial={dialog.ngo} ngos={ngos} add={addReceipt} onReceipt={(id) => nav(`receipt/${id}`)}/>}
      {dialog.type === 'note' && <p className="text-web-muted">{dialog.text}</p>}
      {dialog.type === 'signin' && <><p className="mb-4 text-web-muted">Try a session-only demo account. No password, email, or real account is needed.</p><button className={solid} onClick={() => { setSignedIn(!signedIn); setDialog(null) }}>{signedIn ? 'Sign out of demo' : 'Continue as demo user'}</button></>}
      {dialog.type === 'pass' && pass && <div className="space-y-3"><div className="rounded-2xl bg-web-mint p-4 text-center"><p className="text-lg font-bold">{ngos[pass.ngo].event}</p><p>{date(offsetDay(ngos[pass.ngo].days))} · {slotsOf(ngos[pass.ngo])[dialog.slot]}</p><p>{pass.size} booked · {pass.id}</p><img src="/handful-demo-qr.svg" alt="Scannable QR containing demo text, not a real check-in code" className="mx-auto my-3 size-32"/><p>{pass.completed ? 'Completed in this demo' : 'Confirmed · Demo pass'}</p></div>
        <button className={`${solid} w-full`} onClick={() => {
          const n = ngos[pass.ngo]; const ymd = dateInput(offsetDay(n.days)).replaceAll('-', '')
          const times = dialog.slot ? ['150000', '170000'] : [['100000', '120000'], ['090000', '110000'], ['080000', '100000'], ['073000', '093000']][pass.ngo]
          save(`${pass.id}.ics`, ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Handful//Demo Calendar//EN', 'BEGIN:VEVENT', `UID:${pass.id}@handful.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}`, `DTSTART;TZID=Asia/Kolkata:${ymd}T${times[0]}`, `DTEND;TZID=Asia/Kolkata:${ymd}T${times[1]}`, `SUMMARY:${n.event} (Handful demo)`, `LOCATION:${n.area}\\, Bengaluru`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'), 'text/calendar;charset=utf-8')
        }}><Icon name="calendar"/> Add to calendar</button>
        <button className={`${plain} w-full`} onClick={() => { if (!pass.completed) completeBooking(pass.id); nav('impact') }}>{pass.completed ? 'See impact' : 'Simulate attendance and see impact'}</button>
      </div>}
    </Popup>}
  </div>
}
