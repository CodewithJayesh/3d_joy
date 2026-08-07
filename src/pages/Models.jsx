import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const MODEL_INFO = [
  { label: 'Name', value: 'Porsche 911 Carrera 4S' },
  { label: 'Format', value: 'glTF Binary (.glb)' },
  { label: 'Renderer', value: 'React Three Fiber + drei' },
  { label: 'Controls', value: 'Drag to orbit, scroll to spin' },
]

function Models() {
  return (
    <div className="page">
      <h2>Featured model</h2>
      <GlassPanel size="lg" tone="accent">
        <h2>Porsche 911 Carrera 4S</h2>
        <p>
          The model rendered behind every page on this site is kept mounted across navigation
          for a seamless viewing experience, and rotates a full 360&deg; as you scroll this page
          top to bottom.
        </p>
      </GlassPanel>

      <div className="glass-grid glass-grid--sm" style={{ marginTop: 'var(--space-md)' }}>
        {MODEL_INFO.map(({ label, value }) => (
          <GlassPanel key={label} size="sm" interactive>
            <h3>{label}</h3>
            <p>{value}</p>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}

export default Models
