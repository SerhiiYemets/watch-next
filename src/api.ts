export type Show = {
  id: number
  name: string
  year: string | null
  rating: number | null
  image: string | null
}

type TvMazeShow = {
  id: number
  name: string
  premiered: string | null
  rating: { average: number | null }
  image: { medium: string } | null
}

const TIMEOUT_MS = 15000

export async function fetchTopShows(signal: AbortSignal): Promise<Show[]> {
  signal.throwIfAborted()
  const controller = new AbortController()
  const abort = () => controller.abort()
  const timer = setTimeout(abort, TIMEOUT_MS)
  signal.addEventListener('abort', abort)
  try {
    const res = await fetch('https://api.tvmaze.com/shows?page=0', { signal: controller.signal })
    if (!res.ok) {
      throw new Error(`TVmaze responded with ${res.status}`)
    }
    const shows: TvMazeShow[] = await res.json()
    return [...shows]
      .sort((a, b) => (b.rating.average ?? -1) - (a.rating.average ?? -1))
      .slice(0, 20)
      .map((show) => ({
        id: show.id,
        name: show.name,
        year: show.premiered ? show.premiered.slice(0, 4) : null,
        rating: show.rating.average,
        image: show.image?.medium ?? null,
      }))
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}
