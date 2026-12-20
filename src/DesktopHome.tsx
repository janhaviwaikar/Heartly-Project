import { useState, type ComponentType } from 'react'
import type { Ngo } from './App'

export const webPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark focus-visible:outline-brand disabled:opacity-55'
export const webSecondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 font-semibold text-brand-dark hover:border-brand hover:bg-blush'
export const webCard = 'rounded-[20px] border border-line bg-white shadow-[0_8px_28px_#81243d09]'
export const tiers = [['Documents verified', 'Registration records and organisation details are checked.'], ['Field verified', 'A local coordinator and activity location are confirmed.'], ['Proof-active', 'The NGO regularly shares evidence of how gifts and time were used.']]
const rows = [
  [['calendar', 'Time', 'Join nearby events and volunteer shifts.', 'discover/events'], ['heart', 'Money', 'Give from ₹5 and follow the proof.', 'discover/causes'], ['hand', 'Resources', 'Take on a task or offer items an NGO needs.', 'discover/needs']],
  [['calendar', 'Find volunteers', 'Create events, manage sign-ups, and check volunteers in.', 'ngo-dashboard/events'], ['heart', 'Collect donations', 'Pool small gifts and share proof receipts with donors.', 'ngo-dashboard/donations'], ['hand', 'Collaborate with NGOs', 'Find partners for shared events, resources, and drives.', 'ngo-dashboard/partners']],
]
const faqs = [
  ['How do you verify NGOs?', 'We check registration documents and local activity details. Proof-active organisations also publish recent evidence of their work.'],
  ['Can I really give just ₹5?', 'Yes. Small gifts can be pooled for the same cause. You can follow each gift in your impact receipt.'],
  ['Do I have to donate to volunteer?', 'No. Choose a nearby event, read the safety checklist, and book a free place.'],
  ['What counts as a resource contribution?', 'Offer items on an NGO’s list or volunteer for a specific task. The NGO confirms the details before you deliver or start.'],
]
const section = 'py-12 lg:py-13'
const kicker = 'text-sm font-bold tracking-[.17em] uppercase text-brand-dark'
const title = 'font-display text-[clamp(2rem,4vw,3rem)] leading-[1.09] font-semibold tracking-[-.045em]'
type Glyph = ComponentType<{ name: string; size?: number }>

export function ImagePlaceholder({ className = '', tone = 0 }: { className?: string; tone?: number }) {
  const shades = ['bg-[#f5dce3] text-[#963c54]', 'bg-[#fae9ed] text-[#a14a60]', 'bg-[#edc3cf] text-[#87354e]', 'bg-[#f8e3db] text-[#934944]']
  return <div role="img" aria-label="Image placeholder" className={`relative isolate grid place-items-center overflow-hidden ${shades[tone % 4]} ${className}`}>
    <svg aria-hidden="true" viewBox="0 0 180 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full opacity-35"><circle cx="133" cy="37" r="22" fill="none" stroke="currentColor"/><path d="M-5 109 50 52l35 26 32-27 70 67M-5 126 50 69l35 26 32-27 70 67M15 10v12m-6-6h12" fill="none" stroke="currentColor"/></svg>
    <span className="grid size-11 place-items-center rounded-full border border-white/65 bg-white/45"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-4 3 3 4-5 5 6"/></svg></span>
  </div>
}
function SectionHeading({ label, children }: { label: string; children: string }) {
  return <div className="mb-7 text-center"><p className={kicker}>{label}</p><h2 className={`${title} mt-2`}>{children}</h2></div>
}
export default function DesktopHome({ ngos, Icon, eventDate, slots, receipt, hi }: { ngos: Ngo[]; Icon: Glyph; eventDate: (i: number) => string; slots: (i: number) => number; receipt: string; hi: boolean }) {
  const [audience, setAudience] = useState(0)
  return <>
    <section className="relative grid grid-cols-12 items-center gap-6 pt-12 pb-8 lg:pt-16">
      <div className="col-span-7 min-w-0">
        <p className={`${kicker} mb-5 inline-flex items-center gap-2 rounded-full bg-blush px-3 py-2`}><Icon name="pin" size={16}/> {hi ? 'बेंगलुरु, भारत' : 'Good starts close to home'}</p>
        <h1 className="font-display text-[clamp(2.5rem,5.25vw,4.5rem)] leading-[1.015] font-semibold tracking-[-.055em]">{hi ? '₹5 दें।' : 'Give ₹5.'}<br/>{hi ? 'दो घंटे साथ दें।' : 'Show up for 2 hours.'}<br/><span className="text-brand">{hi ? 'देखें क्या बदला।' : 'See what happened.'}</span></h1>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink">Give your time, money, or resources to verified NGOs near you in India.</p>
        <div className="mt-6 flex flex-wrap gap-3"><a href="#/discover" className={webPrimary}>Explore near you <Icon name="arrow" size={18}/></a><a href="#/for-ngos" className={webSecondary}>I’m an NGO</a></div>
      </div>
      <div className="relative col-span-5 h-[310px] min-w-0 lg:h-[386px]">
        <svg aria-hidden="true" viewBox="0 0 440 360" className="absolute inset-0 size-full text-brand opacity-[.14]"><path d="m235 14-37 31 13 37-38 25-41 6 14 42-53 1 11 35 38 7 40 44 47 97 30-44 35-93 36-29 27-31 41-14-30-28-57 31-40-12-13-34-25-18 11-28zM0 273q137-111 440-77m-414-89q160 31 396 168M123 0q67 165 156 360" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6"/></svg>
        {['top-[8%] left-[5%] h-[31%] w-[51%] -rotate-[18deg]', 'top-[2%] right-[4%] h-[43%] w-[34%] rotate-[24deg]', 'bottom-[12%] left-[10%] h-[45%] w-[31%] rotate-[21deg]', 'right-[1%] bottom-[15%] h-[33%] w-[54%] -rotate-[15deg]'].map((mask, i) => <ImagePlaceholder key={mask} tone={i} className={`absolute rounded-[100px] border-4 border-paper shadow-sm ${mask}`}/>)}
        <span aria-hidden="true" className="absolute top-[5%] left-[4%] size-2 rounded-full bg-brand/45"/><span aria-hidden="true" className="absolute top-[47%] right-[7%] size-3 rounded-full bg-brand/35"/><span aria-hidden="true" className="absolute bottom-[5%] left-[48%] size-2 rounded-full bg-brand/55"/><span aria-hidden="true" className="absolute top-[46%] left-[47%] text-brand"><Icon name="heart" size={22}/></span>
      </div>
      <div className="col-span-12 grid grid-cols-3 gap-3 rounded-[20px] border border-line bg-white/65 px-4 py-3">{[['shield','Every NGO verified'], ['photo','Proof for every gift'], ['heart','Free to volunteer']].map(([icon, text]) => <div key={text} className="flex items-center justify-center gap-2 py-2 font-semibold"><span className="text-brand"><Icon name={icon} size={18}/></span>{text}</div>)}</div>
    </section>
    <section className={section}>
      <SectionHeading label="Choose how you help">What we do</SectionHeading>
      <div className="flex justify-center"><div className="inline-flex gap-1 rounded-full border border-line bg-blush p-1" aria-label="Choose audience">{['I’m an enthusiast','I’m an NGO'].map((name, i) => <button key={name} aria-pressed={i === audience} onClick={() => setAudience(i)} className={i === audience ? webPrimary : 'min-h-11 rounded-full px-5 font-semibold text-brand-dark hover:bg-white'}>{name}</button>)}</div></div>
      <p className="my-5 text-center font-semibold">{audience ? 'Everything you need to run local action' : 'Find NGOs where you can contribute'}</p>
      <div className="grid grid-cols-3 gap-4 lg:gap-6">{rows[audience].map(([icon, name, text, path]) => <article className={`${webCard} flex flex-col p-6 hover:border-brand/50`} key={name}><span className="mb-4 grid size-11 place-items-center rounded-full bg-blush text-brand"><Icon name={icon}/></span><h3 className="font-display text-2xl font-semibold">{name}</h3><p className="mt-2 mb-3 flex-1">{text}</p><a href={`#/${path}`} className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-brand-dark hover:underline" aria-label={`Explore ${name}`}>Explore <Icon name="arrow" size={16}/></a></article>)}</div>
    </section>
    <section id="how-it-works" className={`${section} scroll-mt-32 rounded-[28px] bg-blush px-5 lg:px-10`}>
      <SectionHeading label="From intention to impact">How it works</SectionHeading>
      <ol className="relative grid grid-cols-3 gap-4 text-center before:absolute before:inset-x-[16.7%] before:top-6 before:border-t before:border-brand/35">{[['Find a verified cause','Explore organisations working in your neighbourhood.','discover/ngos'],['Give time, money or resources','Choose a small action that works for you.','discover'],['See the proof','Follow the results in your impact ledger.','impact']].map(([name,text,route], i) => <li className="relative" key={name}><a href={`#/${route}`} className="group block rounded-xl"><span className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-line bg-white font-bold text-brand-dark group-hover:bg-brand group-hover:text-white">0{i+1}</span><h3 className="font-semibold group-hover:underline">{name}</h3><p className="mx-auto mt-2 max-w-[24ch]">{text}</p></a></li>)}</ol>
    </section>
    <section className={section}>
      <SectionHeading label="Local to Bengaluru">Causes near you</SectionHeading>
      <div className="grid grid-cols-3 gap-4 lg:gap-6">{ngos.slice(0, 3).map((ngo,i) => <article className={`${webCard} overflow-hidden hover:border-brand/45`} key={ngo.name}><ImagePlaceholder className="h-28" tone={i}/><div className="p-5"><p className={kicker}>{ngo.category}</p><h3 className="mt-2 font-display text-2xl font-semibold">{ngo.name}</h3><p className="mt-2 mb-4">{ngo.description}</p><a href={`#/ngo/${i}`} className={webSecondary}>Learn more</a></div></article>)}</div>
      <div className="mt-4 text-center"><a className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-dark hover:underline" href="#/discover/causes">View all causes <Icon name="arrow" size={16}/></a></div>
    </section>
    <section id="about" className={`${section} grid scroll-mt-32 grid-cols-12 items-center gap-6 border-y border-line`}>
      <div className="col-span-7"><p className={kicker}>Built on trust</p><h2 className={`${title} mt-2`}>Know who you’re helping.</h2><ul className="mt-5 space-y-4">{tiers.map(([name,text]) => <li key={name} className="flex gap-3"><span className="mt-1 text-[#375f40]"><Icon name="shield" size={18}/></span><div><strong>{name}</strong><p>{text}</p></div></li>)}</ul><a href="#/verify" className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand-dark hover:underline">How we verify</a></div>
      <article className={`${webCard} col-span-5 p-6`}><ImagePlaceholder className="mb-4 h-28 rounded-[15px]" tone={1}/><span className="inline-flex items-center gap-1 rounded-full bg-[#e8f1e8] px-3 py-1 text-sm font-bold text-[#375f40]"><Icon name="check" size={16}/> Verified NGO</span><h3 className="mt-3 font-display text-2xl font-semibold">{ngos[0].name}</h3><p className="mt-1">{ngos[0].area} · {ngos[0].category}</p><a href="#/ngo/0" className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand-dark hover:underline">View NGO profile</a></article>
    </section>
    <section className={section}>
      <SectionHeading label="Follow your contribution">Impact Receipt</SectionHeading>
      <div className="mx-auto grid max-w-[860px] grid-cols-[0.8fr_1.2fr] items-center gap-7 lg:gap-12"><ImagePlaceholder className="aspect-square w-full rounded-full" tone={2}/><article className={`${webCard} p-5 lg:p-7`}><p className={kicker}>Sample receipt</p><h3 className="my-2 font-display text-3xl font-semibold">₹50 to {ngos[0].name}</h3><ol className="my-4 grid gap-2">{['Received','Pooled','Used','Proof added'].map((step,i) => <li className="flex items-center gap-3" key={step}><span className="grid size-7 place-items-center rounded-full bg-[#e8f1e8] text-[#375f40]"><Icon name={i === 3 ? 'heart' : 'check'} size={15}/></span>{step}</li>)}</ol><a href={`#/receipt/${receipt}`} className={webSecondary}>View sample receipt</a></article></div>
    </section>
    <section className={section}>
      <SectionHeading label="Give two hours">Upcoming events</SectionHeading>
      <div className="grid grid-cols-3 gap-4 lg:gap-6">{ngos.slice(0, 3).map((ngo,i) => <article className={`${webCard} flex flex-col p-5 hover:border-brand/45`} key={ngo.name}><span className="mb-3 self-start rounded-full bg-blush px-3 py-1 text-sm font-bold text-brand-dark">{eventDate(i)}</span><h3 className="font-display text-2xl font-semibold">{ngo.event}</h3><p className="mt-2">{ngo.area}, Bengaluru</p><p className="mt-1 mb-4 flex-1">{slots(i)} slots left</p><a href={`#/event/${i}`} className={`${webSecondary} self-start`}>Join <span className="sr-only">{ngo.event}</span></a></article>)}</div>
    </section>
    <section className={`${section} rounded-[28px] bg-blush px-5 text-center`}><SectionHeading label="For organisations">Run an NGO? Get verified and reach local supporters</SectionHeading><ul className="mb-6 flex flex-wrap justify-center gap-x-7 gap-y-3">{['Find local volunteers','Collect small gifts','Share updates and proof'].map(text => <li className="flex items-center gap-2 font-semibold" key={text}><Icon name="check" size={18}/>{text}</li>)}</ul><a href="#/for-ngos/register" className={webPrimary}>Register your NGO</a></section>
    <section className={`${section} mx-auto max-w-3xl`}><SectionHeading label="Good to know">Frequently asked questions</SectionHeading><div className="grid gap-2">{faqs.map(([question,answer]) => <details className={`${webCard} px-5 open:bg-blush`} key={question}><summary className="min-h-12 cursor-pointer py-3 font-semibold hover:text-brand-dark">{question}</summary><p className="pb-4">{answer}</p></details>)}</div></section>
  </>
}
