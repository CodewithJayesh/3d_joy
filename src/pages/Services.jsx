import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const SERVICES = [
  { title: '3D Model Integration', desc: 'Bring .glb/.gltf assets into a fast, interactive web viewer.' },
  { title: 'Custom Web Experiences', desc: 'React-based sites and product showcases built to spec.' },
  { title: 'Performance Tuning', desc: 'Keep large 3D scenes smooth across devices and browsers.' },
]

const ADD_ONS = [
  { title: 'Asset optimization', desc: 'Compress and retopologize models for the web.' },
  { title: 'Ongoing support', desc: 'Monthly updates and monitoring.' },
]

function Services() {
  return (
    <div className="page">
      <h2>Services</h2>
      <GlassPanel size="lg">
        <p>
          From a single embedded model to a full multi-page showcase like this one, here's what
          we can build.
        </p>
      </GlassPanel>

      <div className="glass-grid" style={{ marginTop: 'var(--space-md)' }}>
        {SERVICES.map(({ title, desc }) => (
          <GlassPanel key={title} interactive>
            <h3>{title}</h3>
            <p>{desc}</p>
          </GlassPanel>
        ))}
      </div>

      <div className="glass-grid glass-grid--sm" style={{ marginTop: 'var(--space-md)' }}>
        {ADD_ONS.map(({ title, desc }) => (
          <GlassPanel key={title} size="sm" tone="muted">
            <h3>{title}</h3>
            <p>{desc}</p>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}

export default Services
