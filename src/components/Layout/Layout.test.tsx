import { render, screen } from '@testing-library/react'
import { Layout } from './Layout'

describe('Layout', () => {
  it('renders header, main content and footer', () => {
    render(
      <Layout>
        <p>page content</p>
      </Layout>,
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent('page content')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the hero inside the header', () => {
    render(
      <Layout hero={<h1>Hero</h1>}>
        <p>page content</p>
      </Layout>,
    )

    expect(screen.getByRole('banner')).toContainElement(
      screen.getByRole('heading', { name: 'Hero' }),
    )
  })

  it('renders the toolbar outside the header and the main content', () => {
    render(
      <Layout toolbar={<p>toolbar</p>}>
        <p>page content</p>
      </Layout>,
    )

    const toolbar = screen.getByText('toolbar')
    expect(screen.getByRole('banner')).not.toContainElement(toolbar)
    expect(screen.getByRole('main')).not.toContainElement(toolbar)
  })
})
