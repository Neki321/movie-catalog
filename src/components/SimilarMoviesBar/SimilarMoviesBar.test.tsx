import { render, screen } from '@testing-library/react'
import { SimilarMoviesBar } from './SimilarMoviesBar'

describe('SimilarMoviesBar', () => {
  it('names the genre of the similar movies', () => {
    render(<SimilarMoviesBar genre="Action" />)

    expect(screen.getByText(/More films by/)).toHaveTextContent('More films by Action genre')
  })
})
