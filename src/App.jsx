import { useState } from 'react'
import { Symbols } from './Icons.jsx'
import { Navigation, Footer } from './Navigation.jsx'
import { Hero, About, Questions } from './Sections.jsx'
import { photo, services } from './content.js'
import Catalogue from './Catalogue.jsx'
import Gallery from './Gallery.jsx'
import Booking from './Booking.jsx'

function Services({ onSelect }) {
  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="section-title">
        <p className="script">Our services</p>
        <h2 id="services-title">From Haldi to the Reception</h2>
        <p>Choose a celebration to start your enquiry. You can include more than one ceremony in your message.</p>
      </div>
      <div className="services-grid">
        {services.map(service => (
          <article key={service.image}>
            <img loading="lazy" src={photo(service.image)} alt={service.alt} width="617" height="617" />
            <h3>{service.heading}</h3>
            <p>{service.description}</p>
            <a href="#booking" onClick={() => onSelect({ event: service.event, design: '' })}>
              {service.label}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [selection, setSelection] = useState({ event: '', design: '' })
  return (
    <>
      <Symbols />
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Services onSelect={setSelection} />
        <Catalogue />
        <Gallery onSelect={setSelection} />
        <Booking selection={selection} onChange={setSelection} />
        <Questions />
      </main>
      <Footer />
    </>
  )
}

