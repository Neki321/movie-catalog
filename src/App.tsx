import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { SearchForm } from '@/components/SearchForm'
import type { SearchBy } from '@/types/search'

// Temporary local state: it moves to the Redux store in a later commit.
function App() {
  const [searchBy, setSearchBy] = useState<SearchBy>('title')
  const [query, setQuery] = useState('')

  return (
    <Layout
      hero={<SearchForm searchBy={searchBy} onSearchByChange={setSearchBy} onSubmit={setQuery} />}
    >
      <p>
        {query ? `Searching for "${query}" by ${searchBy}` : 'Search results will appear here.'}
      </p>
    </Layout>
  )
}

export default App
