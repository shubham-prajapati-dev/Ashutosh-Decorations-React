import { photo } from './content.js'
import './catalogue.css'

const fileName = 'Ashutosh-Decorations-Catalogue.pdf'

// The optional single-file export embeds the PDF. The hosted site uses a normal link.
const pdfUrl = (typeof document !== 'undefined' && document.getElementById('root')?.dataset.catalogue)
  || './' + fileName

export default function Catalogue() {
  return (
    <section id="catalogue" className="catalogue section" aria-labelledby="catalogue-title">
      <div className="catalogue-copy">
        <p className="script">Ashutosh Decorations</p>
        <h2 id="catalogue-title">Décor Catalogue</h2>
        <p>Explore wedding stages, haldi and mehendi backdrops, mandaps, birthday displays and anniversary decorations.</p>
        <p>Found a design you like? Share the page number in your <a href="#booking">enquiry</a>.</p>
        <div className="actions">
          <a className="btn primary" href={pdfUrl} target="_blank" rel="noopener noreferrer"
            aria-label="Open PDF catalogue in a new tab">
            <svg className="icon" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14" />
            </svg>
            Open PDF
          </a>
          <a className="btn outline" href={pdfUrl} download={fileName}>Download PDF</a>
        </div>
        <small>15 pages · 16.2 MB</small>
      </div>
      <a className="catalogue-pages" href={pdfUrl} target="_blank" rel="noopener noreferrer"
        aria-label="Open the Ashutosh Decorations catalogue in a new tab">
        <img src={photo('catalogue-5')} alt="" loading="lazy" width="390" height="551" />
        <img src={photo('catalogue-10')} alt="" loading="lazy" width="390" height="551" />
        <img src={photo('catalogue-1')} alt="Catalogue cover featuring six floral stage designs" loading="lazy" width="600" height="848" />
      </a>
    </section>
  )
}

