import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import About from '../../pages/About'
import Models from '../../pages/Models'
import Gallery from '../../pages/Gallery'
import Services from '../../pages/Services'
import Team from '../../pages/Team'

describe('Inner Showcase Pages', () => {
  describe('About Page', () => {
    it('renders overview and core value cards', () => {
      render(<About />)
      expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument()
      expect(screen.getByText(/This site is a showcase for real-time 3D rendering on the web/i)).toBeInTheDocument()
      
      expect(screen.getByText('Mission')).toBeInTheDocument()
      expect(screen.getByText('Make real-time 3D on the web feel effortless.')).toBeInTheDocument()

      expect(screen.getByText('Vision')).toBeInTheDocument()
      expect(screen.getByText('Craft')).toBeInTheDocument()
    })
  })

  describe('Models Page', () => {
    it('renders featured model header and specification cards', () => {
      render(<Models />)
      expect(screen.getByRole('heading', { level: 2, name: 'Featured model' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Porsche 911 Carrera 4S' })).toBeInTheDocument()
      
      expect(screen.getByText('Name')).toBeInTheDocument()
      expect(screen.getByText('Format')).toBeInTheDocument()
      expect(screen.getByText('glTF Binary (.glb)')).toBeInTheDocument()
      expect(screen.getByText('Renderer')).toBeInTheDocument()
      expect(screen.getByText('Controls')).toBeInTheDocument()
    })
  })

  describe('Gallery Page', () => {
    it('renders gallery header and angle cards', () => {
      render(<Gallery />)
      expect(screen.getByRole('heading', { level: 2, name: 'Gallery' })).toBeInTheDocument()
      expect(screen.getByText('Every angle, one model')).toBeInTheDocument()

      const expectedAngles = ['Exterior', 'Interior', 'Wheels', 'Rear', 'Profile', 'Detail']
      expectedAngles.forEach((angle) => {
        expect(screen.getByText(angle)).toBeInTheDocument()
      })
    })
  })

  describe('Services Page', () => {
    it('renders primary services and add-on cards', () => {
      render(<Services />)
      expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument()
      
      expect(screen.getByText('3D Model Integration')).toBeInTheDocument()
      expect(screen.getByText('Custom Web Experiences')).toBeInTheDocument()
      expect(screen.getByText('Performance Tuning')).toBeInTheDocument()

      expect(screen.getByText('Asset optimization')).toBeInTheDocument()
      expect(screen.getByText('Ongoing support')).toBeInTheDocument()
    })
  })

  describe('Team Page', () => {
    it('renders team roster, hiring CTA link, and open roles', () => {
      render(
        <MemoryRouter>
          <Team />
        </MemoryRouter>
      )
      expect(screen.getByRole('heading', { level: 2, name: 'Team' })).toBeInTheDocument()
      expect(screen.getByText('Founder')).toBeInTheDocument()
      expect(screen.getByText('Designer')).toBeInTheDocument()
      expect(screen.getByText('Developer')).toBeInTheDocument()

      expect(screen.getByRole('heading', { level: 2, name: "We're hiring" })).toBeInTheDocument()
      const contactCta = screen.getByRole('link', { name: /Get in touch/i })
      expect(contactCta).toHaveAttribute('href', '/contact')

      expect(screen.getByText('3D Artist')).toBeInTheDocument()
      expect(screen.getByText('Frontend Engineer')).toBeInTheDocument()
    })
  })
})
