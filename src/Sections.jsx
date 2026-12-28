import { Icon } from './Icons.jsx'
import { photo } from './content.js'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src={photo('aisle')} alt="A pink petal aisle leading to a flower-covered mandap in the hills" width="1774" height="887" fetchPriority="high" />
        <div className="hero-copy">
          <p className="script">Plan your wedding with us</p>
          <h1 id="hero-title">A Beautiful Setting for Every Vow</h1>
          <p className="summary">From marigold haldi backdrops to rose-covered mandaps, we bring your favourite colours and family traditions into every detail.</p>
          <div className="actions"><a className="btn primary" href="#booking">Enquire now</a><a className="btn light" href="#gallery">View gallery</a></div>
        </div>
        <a className="down" href="#about" aria-label="Learn about Ashutosh Decorations"><Icon name="chevron" /></a>
      </section>
  )
}

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
        <div className="pair pair-left">
          <img src={photo('garland')} alt="A bride holding a rose and jasmine garland" width="617" height="617" />
          <img src={photo('garden')} alt="A couple beneath a pink garden arch" width="617" height="617" />
        </div>
        <div className="intro">
          <p className="script">About Ashutosh Decorations</p>
          <h2 id="about-title">A Wedding That<br />Feels Like You</h2>
          <p>Maybe it’s the scent of jasmine from your childhood garden, or the exact pink of your wedding lehenga. We start with those details and carry them through the entrance, the stage and the flowers on each table.</p>
          <a className="btn outline" href="#services">Our services</a>
        </div>
        <div className="pair pair-right">
          <img src={photo('roses')} alt="Pink roses and candles on a reception table" width="617" height="617" />
          <img src={photo('vows')} alt="A newlywed couple wearing pink garlands" width="617" height="617" />
        </div>
      </section>
  )
}

export function Questions() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
        <div className="faq-images">
          <img loading="lazy" src={photo('swing')} width="617" height="617" alt="A floral mehendi swing under pink parasols" />
          <img loading="lazy" src={photo('evening')} width="617" height="617" alt="Candlelit reception tables in a courtyard" />
        </div>
        <div>
          <p className="script">Before you book</p>
          <h2 id="faq-title">Common Questions</h2>
          <details><summary>Can I share a photo of a design I like?</summary><p>Yes. Pick a gallery design or attach your own photo in WhatsApp or email once your draft opens. Tell us which colours or details you want to keep.</p></details>
          <details><summary>What affects the cost of my décor?</summary><p>The venue size, flowers, lighting, stage dimensions and number of ceremonies all affect the quote. A venue photo and a rough budget help us suggest suitable options.</p></details>
          <details><summary>Do you decorate in my city?</summary><p>Include your city and venue in the enquiry so we can check travel, setup time and availability for your date.</p></details>
          <details><summary>Does an enquiry reserve my date?</summary><p>An enquiry starts a conversation. We’ll need to confirm the date, the design and the quote with you before booking.</p></details>
        </div>
      </section>
  )
}
