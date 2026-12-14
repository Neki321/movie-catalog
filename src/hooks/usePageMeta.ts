import { useEffect } from 'react'

const APP_TITLE = import.meta.env.VITE_APP_TITLE || 'Movie Catalog'
const DEFAULT_DESCRIPTION =
  'Search movies by title or genre and sort them by rating or release date.'

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_TITLE}` : APP_TITLE
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description || DEFAULT_DESCRIPTION)
  }, [title, description])
}
