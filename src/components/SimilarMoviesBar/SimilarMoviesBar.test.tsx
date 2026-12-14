import { render, screen } from '@testing-library/react'
import { SimilarMoviesBar } from './SimilarMoviesBar'

describe('SimilarMoviesBar', () => {
  it('names the movie the others are similar to', () => {
    render(<SimilarMoviesBar title="Inception" />)

    expect(screen.getByText(/Films similar to/)).toHaveTextContent('Films similar to Inception')
  })
})
