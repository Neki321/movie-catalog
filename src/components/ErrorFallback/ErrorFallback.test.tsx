import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ErrorFallback } from './ErrorFallback'

describe('ErrorFallback', () => {
  it('shows an error message as an alert', () => {
    render(<ErrorFallback onRetry={() => {}} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })

  it('calls onRetry when the button is clicked', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    render(<ErrorFallback onRetry={onRetry} />)

    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('matches the snapshot', () => {
    const { asFragment } = render(<ErrorFallback onRetry={() => {}} />)

    expect(asFragment()).toMatchSnapshot()
  })
})
