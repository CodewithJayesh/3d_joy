import { Link } from 'react-router-dom'
import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const TEAM = [
  { name: 'Team Member', role: 'Founder' },
  { name: 'Team Member', role: 'Designer' },
  { name: 'Team Member', role: 'Developer' },
]

const OPEN_ROLES = ['3D Artist', 'Frontend Engineer']

function Team() {
  return (
    <div className="page">
      <h2>Team</h2>
      <div className="glass-grid">
        {TEAM.map(({ name, role }, i) => (
          <GlassPanel key={`${name}-${i}`} interactive>
            <h3>{name}</h3>
            <p>{role}</p>
          </GlassPanel>
        ))}
      </div>

      <GlassPanel size="lg" tone="accent" style={{ marginTop: 'var(--space-md)' }}>
        <h2>We're hiring</h2>
        <p>Join us in building interactive 3D web experiences.</p>
        <Link to="/contact" className="btn">
          Get in touch
        </Link>
      </GlassPanel>

      <div className="glass-grid glass-grid--sm" style={{ marginTop: 'var(--space-md)' }}>
        {OPEN_ROLES.map((role) => (
          <GlassPanel key={role} size="sm" tone="muted">
            <h3>{role}</h3>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}

export default Team
