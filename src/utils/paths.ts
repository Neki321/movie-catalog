export const searchPath = (query: string) => (query ? `/search/${encodeURIComponent(query)}` : '/')

export const filmPath = (id: number) => `/film/${id}`
