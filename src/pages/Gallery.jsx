import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const ITEMS = [
  { title: 'Exterior', desc: 'Full-body view from the front quarter.' },
  { title: 'Interior', desc: 'Cabin and dashboard detail.' },
  { title: 'Wheels', desc: 'Close-up on the alloy wheel design.' },
  { title: 'Rear', desc: 'Rear fascia and lighting.' },
  { title: 'Profile', desc: 'Side profile silhouette.' },
  { title: 'Detail', desc: 'Badge and trim close-up.' },
]

function Gallery() {
  return (
    <div className="page">
      <h2>Gallery</h2>
      <GlassPanel size="lg" tone="muted">
        <h2>Every angle, one model</h2>
        <p>Scroll to spin the model behind this page and see each of the views below come to life.</p>
      </GlassPanel>

      <div className="glass-grid" style={{ marginTop: 'var(--space-md)' }}>
        {ITEMS.map(({ title, desc }) => (
          <GlassPanel key={title} className="gallery-card" interactive>
            <h3>{title}</h3>
            <p>{desc}</p>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}

export default Gallery
