import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the logo inside a contentinfo landmark', () => {
    render(<Footer />)

    expect(screen.getByRole('contentinfo')).toHaveTextContent('Movie Catalog')
  })

  it('credits TMDB as the data source', () => {
    render(<Footer />)

    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    )
    expect(screen.getByRole('link', { name: 'TMDB' })).toHaveAttribute(
      'href',
      'https://www.themoviedb.org/',
    )
    expect(screen.getByRole('img', { name: 'TMDB logo' })).toBeInTheDocument()
  })
})
