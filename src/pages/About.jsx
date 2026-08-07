import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const VALUES = [
  { title: 'Mission', desc: 'Make real-time 3D on the web feel effortless.' },
  { title: 'Vision', desc: 'Every product page tells its story in 3D, not just photos.' },
  { title: 'Craft', desc: 'Fast, accessible, and detailed at every size.' },
]

function About() {
  return (
    <div className="page">
      <h2>About</h2>
      <GlassPanel size="lg">
        <p>
          This site is a showcase for real-time 3D rendering on the web, built with React,
          Vite, and React Three Fiber. The model behind this page stays loaded and visible as
          you move between sections &mdash; nothing reloads on navigation, and it spins as you
          scroll.
        </p>
      </GlassPanel>

      <div className="glass-grid" style={{ marginTop: 'var(--space-md)' }}>
        {VALUES.map(({ title, desc }) => (
          <GlassPanel key={title} size="sm" tone="muted">
            <h3>{title}</h3>
            <p>{desc}</p>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}

export default About
