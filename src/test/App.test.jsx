import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

// Mock 3D scene to isolate UI and routing tests
vi.mock('../components/Scene', () => ({
  default: () => <div data-testid="mock-3d-scene">Mock 3D Scene</div>,
}))

describe('App Component Integration & Routing', () => {
  const renderApp = (initialRoute = '/') => {
    return render(
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    )
  }

  it('renders persistent layout elements (Scene, Header, Footer)', () => {
    renderApp('/')
    expect(screen.getByTestId('mock-3d-scene')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('navigates seamlessly across all routes via navigation menu', async () => {
    const user = userEvent.setup()
    renderApp('/')

    const header = screen.getByRole('banner')

    // Initial state is Home
    expect(screen.getByRole('heading', { level: 1, name: /A 3D showcase, built with React/i })).toBeInTheDocument()

    // Navigate to About
    await user.click(within(header).getByRole('link', { name: 'About' }))
    expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument()

    // Navigate to Models
    await user.click(within(header).getByRole('link', { name: 'Models' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Featured model' })).toBeInTheDocument()

    // Navigate to Gallery
    await user.click(within(header).getByRole('link', { name: 'Gallery' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Gallery' })).toBeInTheDocument()

    // Navigate to Services
    await user.click(within(header).getByRole('link', { name: 'Services' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument()

    // Navigate to Team
    await user.click(within(header).getByRole('link', { name: 'Team' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Team' })).toBeInTheDocument()

    // Navigate to Contact
    await user.click(within(header).getByRole('link', { name: 'Contact' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument()

    // Navigate back to Home via Logo
    await user.click(within(header).getByRole('link', { name: 'Showcase' }))
    expect(screen.getByRole('heading', { level: 1, name: /A 3D showcase, built with React/i })).toBeInTheDocument()
  })

  it('navigates via footer links', async () => {
    const user = userEvent.setup()
    renderApp('/')

    const footer = screen.getByRole('contentinfo')
    await user.click(within(footer).getByRole('link', { name: 'Services' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument()
  })

  it('scrolls to top on route change', async () => {
    const user = userEvent.setup()
    renderApp('/')

    const header = screen.getByRole('banner')
    await user.click(within(header).getByRole('link', { name: 'About' }))
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })
})
