import { Link } from 'react-router-dom'
import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const STATS = [
  { label: 'Polygons', value: '1.2M' },
  { label: 'Textures', value: '4K' },
  { label: 'Frame rate', value: '60 FPS' },
]

function Home() {
  return (
    <div className="page">
      <GlassPanel size="lg" className="hero">
        <h1>A 3D showcase, built <br /> with  React</h1>
        <p>
          Explore an interactive model rendered live in the browser with React Three Fiber &mdash;
          drag to rotate, scroll to spin it a full 360&deg;, and browse the site around it.
        </p>
        <Link to="/models" className="btn">
          View the model
        </Link>
      </GlassPanel>

      <div className="glass-grid glass-grid--sm" style={{ marginTop: 'var(--space-md)' }}>
        {STATS.map(({ label, value }) => (
          <GlassPanel key={label} size="sm" tone="accent">
            <h3>{value}</h3>
            <p>{label}</p>
          </GlassPanel>
        ))}
      </div>

      <GlassPanel tone="muted" style={{ marginTop: 'var(--space-md)' }}>
        <h2>What's on this site</h2>
        <p>
          Browse the model in detail on the Models page, see it from every angle in the Gallery,
          learn about the services we offer, meet the team, or get in touch &mdash; the 3D scene
          stays with you the whole way.
        </p>
      </GlassPanel>
    </div>
  )
}

export default Home
