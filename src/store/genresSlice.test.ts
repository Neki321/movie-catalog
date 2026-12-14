import { fetchGenreNames } from '@/api/tmdb'
import { fetchGenreList } from './genresSlice'
import { setupStore } from './store'

vi.mock('@/api/tmdb')

describe('genresSlice', () => {
  beforeEach(() => {
    vi.mocked(fetchGenreNames).mockReset()
  })

  it('stores the loaded genres and does not load them twice', async () => {
    vi.mocked(fetchGenreNames).mockResolvedValue(['Action', 'Drama'])
    const store = setupStore()

    await store.dispatch(fetchGenreList())
    await store.dispatch(fetchGenreList())

    expect(store.getState().genres.items).toEqual(['Action', 'Drama'])
    expect(fetchGenreNames).toHaveBeenCalledTimes(1)
  })

  it('tries again after a failed request', async () => {
    vi.mocked(fetchGenreNames).mockRejectedValueOnce(new Error('Network down'))
    vi.mocked(fetchGenreNames).mockResolvedValue(['Action'])
    const store = setupStore()

    await store.dispatch(fetchGenreList())
    expect(store.getState().genres.status).toBe('failed')

    await store.dispatch(fetchGenreList())
    expect(store.getState().genres.items).toEqual(['Action'])
  })
})
