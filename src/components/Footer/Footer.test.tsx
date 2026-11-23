import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the logo inside a contentinfo landmark', () => {
    render(<Footer />)

    expect(screen.getByRole('contentinfo')).toHaveTextContent('Movie Catalog')
  })
})
