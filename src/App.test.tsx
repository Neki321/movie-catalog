import { render, screen } from '@testing-library/react'
import App from '@/App'

describe('App', () => {
  it('renders the page layout', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
