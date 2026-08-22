import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NavMenu from '../../components/NavMenu'

describe('NavMenu Component', () => {
  const renderNavMenu = (initialRoute = '/') => {
    return render(
      <MemoryRouter initialEntries={[initialRoute]}>
        <NavMenu />
      </MemoryRouter>
    )
  }

  it('renders all 7 navigation links', () => {
    renderNavMenu()
    const expectedLinks = [
      { text: 'Home', href: '/' },
      { text: 'About', href: '/about' },
      { text: 'Models', href: '/models' },
      { text: 'Gallery', href: '/gallery' },
      { text: 'Services', href: '/services' },
      { text: 'Team', href: '/team' },
      { text: 'Contact', href: '/contact' },
    ]

    expectedLinks.forEach(({ text, href }) => {
      const link = screen.getByRole('link', { name: text })
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute('href', href)
    })
  })

  it('marks the active link correctly for the root route', () => {
    renderNavMenu('/')
    const homeLink = screen.getByRole('link', { name: 'Home' })
    const aboutLink = screen.getByRole('link', { name: 'About' })

    expect(homeLink).toHaveClass('active')
    expect(aboutLink).not.toHaveClass('active')
  })

  it('marks the active link correctly for nested routes', () => {
    renderNavMenu('/gallery')
    const galleryLink = screen.getByRole('link', { name: 'Gallery' })
    const homeLink = screen.getByRole('link', { name: 'Home' })

    expect(galleryLink).toHaveClass('active')
    expect(homeLink).not.toHaveClass('active')
  })
})
