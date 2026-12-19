export const heartPath = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z'

export function HeartlyMark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-brand text-white">
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={heartPath}/></svg>
  </span>
}

export function HeartlyWordmark() {
  return <span className="font-sans text-[26px] leading-none font-bold tracking-[-.045em]">Heartly<span className="text-brand">.</span></span>
}
