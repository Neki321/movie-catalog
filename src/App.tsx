import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import type { SearchBy } from '@/types/search'
import type { SortBy } from '@/types/sort'

// Temporary local state: it moves to the Redux store in a later commit.
function App() {
  const [searchBy, setSearchBy] = useState<SearchBy>('title')
  const [sortBy, setSortBy] = useState<SortBy>('rating')
  const [query, setQuery] = useState('')

  return (
    <Layout
      hero={<SearchForm searchBy={searchBy} onSearchByChange={setSearchBy} onSubmit={setQuery} />}
      toolbar={<ResultsBar count={0} sortBy={sortBy} onSortChange={setSortBy} />}
    >
      <p>
        {query ? `Searching for "${query}" by ${searchBy}` : 'Search results will appear here.'}
      </p>
    </Layout>
  )
}

export default App
