import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h3>Showcase</h3>
        <p>A 3D model showcase built with React Three Fiber.</p>
      </div>
      <div>
        <h3>Explore</h3>
        <ul>
          <li>
            <Link to="/models">Models</Link>
          </li>
          <li>
            <Link to="/gallery">Gallery</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
        </ul>
      </div>
      <div>
        <h3>Company</h3>
        <ul>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/team">Team</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
      <p className="copyright">&copy; {new Date().getFullYear()} Showcase. All rights reserved.</p>
    </footer>
  )
}

export default Footer
