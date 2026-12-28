import { useRef, useState } from 'react'
import { Icon } from './Icons.jsx'
import { looks, photo } from './content.js'

const wrap = index => (index + looks.length) % looks.length

export default function Gallery({ onSelect }) {
  const [index, setIndex] = useState(0)
  const viewer = useRef(null)
  const current = looks[index]

  function move(step) {
    setIndex(previous => wrap(previous + step))
  }

  function choose() {
    if (viewer.current.open) viewer.current.close()
    onSelect({ event: current.event, design: current.title })
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  function neighbour(step) {
    const next = looks[wrap(index + step)]
    const label = step === 1 ? 'Next design' : 'Previous design'
    return (
      <button type="button" className={'side ' + (step === 1 ? 'next' : 'prev')}
        aria-label={label + ': ' + next.title} onClick={() => move(step)}>
        <img src={photo(next.image)} alt="" loading="lazy" />
        <span><Icon name="chevron" /></span>
      </button>
    )
  }

  return (
    <section id="gallery" className="gallery section" aria-labelledby="gallery-title" onKeyDown={handleKeys}>
      <div className="section-title">
        <p className="script">The gallery</p>
        <h2 id="gallery-title">Find Your Favourite Look</h2>
        <p>These sample designs are here for inspiration. Choose one to include in your enquiry.</p>
      </div>
      <div className="carousel" role="group" aria-label="Décor ideas">
        {neighbour(-1)}
        <button id="zoom" type="button" aria-label={'Enlarge design: ' + current.title}
          onClick={() => viewer.current.showModal()}>
          <img src={photo(current.image)} alt={current.alt} loading="lazy" />
          <span><Icon name="expand" /></span>
        </button>
        {neighbour(1)}
      </div>
      <h3 id="look-title" aria-live="polite">{current.title}</h3>
      <div className="dots" role="group" aria-label="Select a design">
        {looks.map((look, i) => (
          <button key={look.image} type="button" aria-label={look.title}
            aria-pressed={i === index} onClick={() => setIndex(i)} />
        ))}
      </div>
      <a className="btn primary" href="#booking" onClick={choose}>Enquire about this look</a>
      <dialog ref={viewer} id="viewer" aria-labelledby="detail-title"
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <button className="close" type="button" aria-label="Close image"
          onClick={() => viewer.current.close()}>×</button>
        <img src={photo(current.image)} alt={current.alt} loading="lazy" />
        <h3 id="detail-title">{current.title}</h3>
        <a className="btn primary" href="#booking" onClick={choose}>Enquire about this look</a>
      </dialog>
    </section>
  )
}

