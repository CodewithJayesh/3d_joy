import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../../pages/Home'

describe('Home Page', () => {
  const renderHome = () => {
    return render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
  }

  it('renders hero heading and description', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 1, name: /A 3D showcase, built with React/i })).toBeInTheDocument()
    expect(screen.getByText(/Explore an interactive model rendered live in the browser/i)).toBeInTheDocument()
  })

  it('renders CTA link to models page', () => {
    renderHome()
    const cta = screen.getByRole('link', { name: /View the model/i })
    expect(cta).toBeInTheDocument()
    expect(cta).toHaveAttribute('href', '/models')
    expect(cta).toHaveClass('btn')
  })

  it('renders 3D performance stats cards', () => {
    renderHome()
    expect(screen.getByText('1.2M')).toBeInTheDocument()
    expect(screen.getByText('Polygons')).toBeInTheDocument()

    expect(screen.getByText('4K')).toBeInTheDocument()
    expect(screen.getByText('Textures')).toBeInTheDocument()

    expect(screen.getByText('60 FPS')).toBeInTheDocument()
    expect(screen.getByText('Frame rate')).toBeInTheDocument()
  })

  it('renders the "What\'s on this site" overview section', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 2, name: "What's on this site" })).toBeInTheDocument()
    expect(screen.getByText(/Browse the model in detail on the Models page/i)).toBeInTheDocument()
  })
})
