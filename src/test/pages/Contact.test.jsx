import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contact from '../../pages/Contact'

describe('Contact Page', () => {
  it('renders heading and contact info cards', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByText('hello@showcase.dev')).toBeInTheDocument()
    expect(screen.getByText('Remote')).toBeInTheDocument()
    expect(screen.getByText('Mon–Fri, 9am–6pm')).toBeInTheDocument()
  })

  it('renders all required form controls', () => {
    render(<Contact />)
    const nameInput = screen.getByLabelText(/Name/i)
    const emailInput = screen.getByLabelText(/Email/i)
    const messageInput = screen.getByLabelText(/Message/i)
    const submitBtn = screen.getByRole('button', { name: /Send/i })

    expect(nameInput).toBeInTheDocument()
    expect(nameInput).toBeRequired()
    expect(nameInput).toHaveAttribute('type', 'text')

    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toBeRequired()
    expect(emailInput).toHaveAttribute('type', 'email')

    expect(messageInput).toBeInTheDocument()
    expect(messageInput).toBeRequired()

    expect(submitBtn).toBeInTheDocument()
    expect(submitBtn).toHaveAttribute('type', 'submit')
  })

  it('allows the user to type and submit form without errors', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    const nameInput = screen.getByLabelText(/Name/i)
    const emailInput = screen.getByLabelText(/Email/i)
    const messageInput = screen.getByLabelText(/Message/i)
    const submitBtn = screen.getByRole('button', { name: /Send/i })

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.type(messageInput, 'I want to build a 3D web showcase.')

    expect(nameInput).toHaveValue('John Doe')
    expect(emailInput).toHaveValue('john@example.com')
    expect(messageInput).toHaveValue('I want to build a 3D web showcase.')

    // Trigger form submit
    await user.click(submitBtn)
    // No error thrown and preventDefault handled
  })
})
