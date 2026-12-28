import { useEffect, useRef, useState } from 'react'
import { Brand } from './Icons.jsx'
import { CONTACT } from './content.js'

const links = [
  ['home', 'Home'], ['about', 'About us'], ['services', 'Services'],
  ['gallery', 'Gallery'], ['booking', 'Booking'], ['contact', 'Contact'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="ribbon">
        <svg aria-hidden="true"><use href="#sprig" /></svg>
        <span><a href="#catalogue">Décor catalogue</a> · <a href="#booking">Check availability</a></span>
        <svg aria-hidden="true"><use href="#sprig" /></svg>
      </div>
      <header className="header" ref={header}>
        <nav aria-label="Main navigation" onClick={e => {
          if (e.target.closest('a')) setOpen(false)
        }}>
          <Brand />
          <button type="button" ref={menuButton} className="menu" aria-controls="links"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open} onClick={() => setOpen(value => !value)}>
            <span /><span /><span />
          </button>
          <div className="links" id="links">
            {links.map(([id, label]) =>
              <a key={id} href={'#' + id} aria-current={id === 'home' ? 'page' : undefined}>
                {label}
              </a>
            )}
          </div>
        </nav>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer>
      <Brand />
      <nav aria-label="Footer">
        <a href="#services">Services</a>
        <a href="#catalogue">Catalogue</a>
        <a href="#gallery">Gallery</a>
        <a href="#booking">Booking</a>
        <a href="#faq">FAQs</a>
      </nav>
      <div className="footer-contact">
        <a href={CONTACT.call}>{CONTACT.phone}</a>
        <a href={CONTACT.emailLink}>{CONTACT.email}</a>
      </div>
    </footer>
  )
}

