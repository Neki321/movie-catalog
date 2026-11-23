import { render, screen } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('renders the logo inside a banner landmark', () => {
    render(<Header />)

    expect(screen.getByRole('banner')).toHaveTextContent('Movie Catalog')
  })

  it('renders children below the logo', () => {
    render(
      <Header>
        <h1>Find your movie</h1>
      </Header>,
    )

    expect(screen.getByRole('heading', { name: 'Find your movie' })).toBeInTheDocument()
  })
})
