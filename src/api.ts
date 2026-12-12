export type Show = {
  id: number
  name: string
  year: string | null
  rating: number | null
  image: string | null
  poster: string | null
  summary: string | null
  genres: string[]
}

type TvMazeShow = {
  id: number
  name: string
  premiered: string | null
  rating: { average: number | null }
  image: { medium: string; original: string } | null
  summary: string | null
  genres: string[]
}

const TIMEOUT_MS = 15000

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  signal.throwIfAborted()
  const controller = new AbortController()
  const abort = () => controller.abort()
  const timer = setTimeout(abort, TIMEOUT_MS)
  signal.addEventListener('abort', abort)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) {
      throw new Error(`TVmaze responded with ${res.status}`)
    }
    return await res.json()
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}

function toShow(show: TvMazeShow): Show {
  return {
    id: show.id,
    name: show.name,
    year: show.premiered ? show.premiered.slice(0, 4) : null,
    rating: show.rating.average,
    image: show.image?.medium ?? null,
    poster: show.image?.original ?? null,
    summary: show.summary
      ? new DOMParser()
          .parseFromString(show.summary.replace(/<\/p>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n'), 'text/html')
          .body.textContent?.replace(/\n{3,}/g, '\n\n')
          .trim() || null
      : null,
    genres: show.genres,
  }
}

export async function fetchTopShows(signal: AbortSignal): Promise<Show[]> {
  const shows = await fetchJson<TvMazeShow[]>('https://api.tvmaze.com/shows?page=0', signal)
  return [...shows]
    .sort((a, b) => (b.rating.average ?? -1) - (a.rating.average ?? -1))
    .slice(0, 20)
    .map(toShow)
}

export async function searchShows(query: string, signal: AbortSignal): Promise<Show[]> {
  const results = await fetchJson<{ show: TvMazeShow }[]>(
    `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`,
    signal,
  )
  return results.map(({ show }) => toShow(show))
}
