import { Route, Routes } from 'react-router'
import { FilmPage } from '@/components/FilmPage'
import { NotFound } from '@/components/NotFound'
import { SearchPage } from '@/components/SearchPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/search/:query" element={<SearchPage />} />
      <Route path="/film/:id" element={<FilmPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
