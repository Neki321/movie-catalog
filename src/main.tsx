import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router'
import './index.css'
import { AppRoutes } from '@/AppRoutes'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { store } from '@/store/store'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  </StrictMode>,
)
