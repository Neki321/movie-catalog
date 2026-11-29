import { render, screen } from '@testing-library/react'
import { Toolbar } from './Toolbar'

describe('Toolbar', () => {
  it('renders its children', () => {
    render(
      <Toolbar>
        <p>toolbar content</p>
      </Toolbar>,
    )

    expect(screen.getByText('toolbar content')).toBeInTheDocument()
  })
})
