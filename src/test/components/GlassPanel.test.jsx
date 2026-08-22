import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GlassPanel from '../../components/GlassPanel'

describe('GlassPanel Component', () => {
  it('renders children correctly with default props', () => {
    render(<GlassPanel>Hello Glass</GlassPanel>)
    const panel = screen.getByText('Hello Glass')
    expect(panel).toBeInTheDocument()
    expect(panel.tagName).toBe('DIV')
    expect(panel).toHaveClass('glass-panel')
    expect(panel).not.toHaveClass('glass-panel--sm')
    expect(panel).not.toHaveClass('glass-panel--lg')
    expect(panel).not.toHaveClass('glass-panel--muted')
    expect(panel).not.toHaveClass('glass-panel--accent')
    expect(panel).not.toHaveClass('glass-panel--interactive')
  })

  it('renders with custom HTML tag using `as` prop', () => {
    render(<GlassPanel as="section">Section Content</GlassPanel>)
    const section = screen.getByText('Section Content')
    expect(section.tagName).toBe('SECTION')
  })

  it('applies size classes properly', () => {
    const { rerender } = render(<GlassPanel size="sm">Small</GlassPanel>)
    expect(screen.getByText('Small')).toHaveClass('glass-panel--sm')

    rerender(<GlassPanel size="lg">Large</GlassPanel>)
    expect(screen.getByText('Large')).toHaveClass('glass-panel--lg')
  })

  it('applies tone classes properly', () => {
    const { rerender } = render(<GlassPanel tone="muted">Muted</GlassPanel>)
    expect(screen.getByText('Muted')).toHaveClass('glass-panel--muted')

    rerender(<GlassPanel tone="accent">Accent</GlassPanel>)
    expect(screen.getByText('Accent')).toHaveClass('glass-panel--accent')
  })

  it('applies interactive class when interactive prop is true', () => {
    render(<GlassPanel interactive>Interactive Panel</GlassPanel>)
    expect(screen.getByText('Interactive Panel')).toHaveClass('glass-panel--interactive')
  })

  it('combines custom className with generated classes', () => {
    render(
      <GlassPanel size="lg" tone="accent" className="custom-class" data-testid="custom-panel">
        Custom Panel
      </GlassPanel>
    )
    const panel = screen.getByTestId('custom-panel')
    expect(panel).toHaveClass('glass-panel')
    expect(panel).toHaveClass('glass-panel--lg')
    expect(panel).toHaveClass('glass-panel--accent')
    expect(panel).toHaveClass('custom-class')
  })

  it('passes additional HTML attributes like onClick', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()
    render(<GlassPanel onClick={handleClick}>Clickable</GlassPanel>)
    
    await user.click(screen.getByText('Clickable'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
