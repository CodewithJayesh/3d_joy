import { Link } from 'react-router-dom'
import NavMenu from './NavMenu'
import '../styles/layout.css'

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        Showcase
      </Link>
      <NavMenu />
    </header>
  )
}

export default Header
