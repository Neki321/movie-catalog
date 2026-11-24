import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Provider } from 'react-redux'
import { setupStore } from '@/store/store'
import type { RootState } from '@/store/store'

export function renderWithProviders(ui: ReactElement, preloadedState?: Partial<RootState>) {
  const store = setupStore(preloadedState)

  return { store, ...render(<Provider store={store}>{ui}</Provider>) }
}
