import type { SearchBy } from '@/types/search'

export function searchPath(query: string, searchBy: SearchBy = 'title') {
  if (!query) return '/'

  const path = `/search/${encodeURIComponent(query)}`

  return searchBy === 'genre' ? `${path}?by=genre` : path
}

export const filmPath = (id: number) => `/film/${id}`
