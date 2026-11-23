import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '@/App'

describe('App', () => {
  it('renders the page layout with the search form', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toContainElement(screen.getByRole('search'))
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('shows what is being searched after submitting the form', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'drama{Enter}')

    expect(screen.getByRole('main')).toHaveTextContent('Searching for "drama" by genre')
  })
})
