import { useNavigate } from 'react-router'
import { searchPath } from '@/utils/paths'

export function useGenreSearch() {
  const navigate = useNavigate()

  return (genre: string) => {
    navigate(searchPath(genre, 'genre'))
  }
}
