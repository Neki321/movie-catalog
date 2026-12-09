import { render, screen } from '@testing-library/react'
import { StatusMessage } from './StatusMessage'

describe('StatusMessage', () => {
  it('is announced as a status by default', () => {
    render(<StatusMessage>Loading…</StatusMessage>)

    expect(screen.getByRole('status')).toHaveTextContent('Loading…')
  })

  it('is announced as an alert when it is an error', () => {
    render(<StatusMessage isError>Failed</StatusMessage>)

    expect(screen.getByRole('alert')).toHaveTextContent('Failed')
  })
})
