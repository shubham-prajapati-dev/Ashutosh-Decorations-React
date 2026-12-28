export function Symbols() {
  return (
    <svg className="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="lotus" viewBox="0 0 80 42">
          <g fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 37C28 27 30 13 40 2C50 13 52 27 40 37ZM39 37Q14 35 14 10Q24 11 30 19M41 37Q66 35 66 10Q56 11 50 19M35 37Q13 43 2 23Q11 22 17 25M45 37Q67 43 78 23Q69 22 63 25M40 36V19M24 22Q29 29 36 34M56 22Q51 29 44 34"/>
          </g>
          <circle cx="24" cy="8" r="1.75" fill="currentColor"/><circle cx="56" cy="8" r="1.75" fill="currentColor"/>
        </symbol>
        <symbol id="sprig" viewBox="0 0 64 24">
          <path d="M1 13C20 13 45 11 60 15M43 12C48 12 50 5 59 4Q56 12 43 12M31 12Q39 12 45 2Q36 3 31 12M38 13Q45 23 54 21Q49 14 38 13M25 13Q31 21 37 21Q34 15 25 13" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.2"/>
          <circle cx="61" cy="15" r="2" fill="currentColor"/>
        </symbol>
        <symbol id="phone" viewBox="0 0 24 24"><path d="M5 3h3l2 5-3 2q2 5 7 7l2-3 5 2v3q0 2-3 2C11 21 3 13 3 6q0-3 2-3z"/></symbol>
        <symbol id="email" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></symbol>
        <symbol id="whatsapp" viewBox="0 0 24 24"><path d="M3.6 17.2a10 10 0 1 1 3.6 3.5L2 22z"/><path d="M8.2 7h1l1.4 3-1.3 1.3q1 2 3.6 3.3l1.3-1.4 3 1.4q-.1 3-3.1 2.7c-3.8-.5-7.1-4.4-7.4-7.5q-.1-1.9 1.5-2.8Z" strokeWidth="1.25"/></symbol>
        <symbol id="chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
        <symbol id="expand" viewBox="0 0 24 24"><path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/></symbol>
      </defs>
    </svg>
  )
}

export function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={`#${name}`} /></svg>
}

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Ashutosh Decorations home"><svg aria-hidden="true"><use href="#lotus"/></svg><span>Ashutosh</span><small>Decorations</small></a>
  )
}
