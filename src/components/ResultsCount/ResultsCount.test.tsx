import { render, screen } from '@testing-library/react'
import { ResultsCount } from './ResultsCount'

describe('ResultsCount', () => {
  it.each([
    [0, '0 movies found'],
    [1, '1 movie found'],
    [7, '7 movies found'],
  ])('for %i results shows "%s"', (count, text) => {
    render(<ResultsCount count={count} />)

    expect(screen.getByText(/found/)).toHaveTextContent(text)
  })

  it('matches the snapshot', () => {
    const { asFragment } = render(<ResultsCount count={7} />)

    expect(asFragment()).toMatchSnapshot()
  })
})
