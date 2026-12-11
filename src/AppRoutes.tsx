import { Route, Routes } from 'react-router'
import App from '@/App'
import { NotFound } from '@/components/NotFound'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/search/:query" element={<App />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
