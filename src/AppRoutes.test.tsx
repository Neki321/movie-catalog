import { screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '@/AppRoutes'
import { renderWithProviders } from '@/test/renderWithProviders'

function renderAt(path: string) {
  renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('AppRoutes', () => {
  it('shows the search page at the root', () => {
    renderAt('/')

    expect(screen.getByRole('search')).toBeInTheDocument()
  })

  it('shows the 404 page for an unknown address', () => {
    renderAt('/no/such/page')

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
  })
})
