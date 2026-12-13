import { useNavigate } from 'react-router'
import { useAppDispatch } from '@/store/hooks'
import { searchByChanged } from '@/store/searchSlice'
import { searchPath } from '@/utils/paths'

export function useGenreSearch() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  return (genre: string) => {
    dispatch(searchByChanged('genre'))
    navigate(searchPath(genre))
  }
}
