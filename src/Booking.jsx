import { useRef, useState } from 'react'
import { CONTACT, events } from './content.js'
import { Icon } from './Icons.jsx'
import { enquiryDetails, localDay, validNumber } from './enquiry.js'

function Contact() {
  return (
    <div className="contact" id="contact">
      <p className="script">Let’s talk</p>
      <h2 id="booking-title">Tell Us About <br />Your Celebration</h2>
      <p>Share your date, venue and ideas so we can discuss availability and a quote. You can also reach us directly.</p>
      <address>
        <a href={CONTACT.call}><Icon name="phone" />{CONTACT.phone}</a>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" />Chat on WhatsApp
        </a>
        <a href={CONTACT.emailLink}><Icon name="email" />{CONTACT.email}</a>
      </address>
    </div>
  )
}

function Draft({ text }) {
  const [status, setStatus] = useState('')
  const message = useRef(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    } catch {
      message.current?.focus()
      message.current?.select()
      setStatus('Select Copy on your device.')
    }
  }

  return (
    <div className="draft">
      <label>Your enquiry<textarea ref={message} value={text} readOnly rows={6} /></label>
      <button type="button" onClick={copy}>Copy enquiry</button>
      <span role="status">{status}</span>
    </div>
  )
}

export default function Booking({ selection, onChange }) {
  const [draft, setDraft] = useState(null)
  const [today, setToday] = useState(localDay)
  const ideas = useRef(null)

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const field = name => form.elements.namedItem(name)
    for (const key of ['name', 'venue']) {
      field(key).setCustomValidity(values[key].trim() ? '' : 'Please fill in this field.')
    }
    field('phone').setCustomValidity(validNumber(values.phone.trim())
      ? '' : 'Enter a phone number with 10 to 15 digits.')
    field('date').setCustomValidity(values.date && values.date < localDay()
      ? 'Please choose today or a future date.' : '')
    if (!form.reportValidity()) return

    const details = enquiryDetails(values, selection.design)
    setDraft({ message: details.message, selection })
    if (event.nativeEvent.submitter?.value === 'email') {
      window.location.href = details.email
    } else {
      window.open(details.whatsapp, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section className="booking section" id="booking" aria-labelledby="booking-title">
      <div className="booking-inner">
        <Contact />
        <form id="enquiry" onSubmit={submit} onInput={event => {
          event.target.setCustomValidity('')
          setDraft(null)
        }}>
          <div className="fields">
            <label>Your name
              <input name="name" required autoComplete="name" maxLength={65} placeholder="Full name" />
            </label>
            <label>Phone number
              <input type="tel" name="phone" required autoComplete="tel" maxLength={23} inputMode="tel" placeholder="+91 00000 00000" />
            </label>
            <label>Event type
              <select name="event" required value={selection.event}
                onChange={event => onChange({ ...selection, event: event.target.value })}>
                <option value="" disabled>Select an event</option>
                {events.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
            <label>Event date <small>(optional)</small>
              <input type="date" name="date" min={today} onFocus={() => setToday(localDay())} />
            </label>
            <label className="full">City or venue
              <input name="venue" required autoComplete="address-level2" maxLength={120} placeholder="Where will your event take place?" />
            </label>
            {selection.design && (
              <div className="full selected">
                <span>Inspiration: {selection.design}</span>
                <button type="button" aria-label="Remove selected design" onClick={() => {
                  onChange({ ...selection, design: '' })
                  ideas.current?.focus()
                }}>Remove</button>
              </div>
            )}
            <label className="full">Décor ideas <small>(optional)</small>
              <textarea ref={ideas} name="ideas" rows={3} maxLength={480}
                placeholder="Colours, flowers, number of guests or other ceremonies" />
            </label>
          </div>
          <div className="actions">
            <button className="btn primary" type="submit" value="whatsapp">
              <Icon name="whatsapp" />WhatsApp
            </button>
            <button className="btn outline" type="submit" value="email">
              <Icon name="email" />Email
            </button>
          </div>
          <p className="helper">Your message will open as a draft. Review it and press Send in your chosen app.</p>
          {draft?.selection === selection && <Draft text={draft.message} />}
        </form>
      </div>
    </section>
  )
}

