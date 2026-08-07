import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/models', label: 'Models' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/services', label: 'Services' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
]

function NavMenu() {
  return (
    <ul className="nav-menu">
      {LINKS.map(({ to, label }) => (
        <li key={to}>
          <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default NavMenu
