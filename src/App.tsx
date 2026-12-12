import { useEffect, useState } from 'react'
import { fetchTopShows, searchShows, type Show } from './api'
import ShowCard from './components/ShowCard'
import ShowModal from './components/ShowModal'
import ThemeToggle from './components/ThemeToggle'

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; shows: Show[] }

export default function App() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState<{ query: string; state: State } | null>(null)
  const [selected, setSelected] = useState<Show | null>(null)
  const trimmed = query.trim()

  useEffect(() => {
    const controller = new AbortController()
    fetchTopShows(controller.signal)
      .then((shows) => setState({ status: 'success', shows }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ status: 'error' })
        }
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!trimmed) {
      return
    }
    const controller = new AbortController()
    const timer = setTimeout(() => {
      searchShows(trimmed, controller.signal)
        .then((shows) => {
          if (!controller.signal.aborted) {
            setSearch({ query: trimmed, state: { status: 'success', shows } })
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setSearch({ query: trimmed, state: { status: 'error' } })
          }
        })
    }, 300)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [trimmed])

  const searching = trimmed !== ''
  const view: State = !searching
    ? state
    : search?.query === trimmed
      ? search.state
      : { status: 'loading' }

  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto w-full max-w-7xl px-4 pt-10 pb-8 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-[0.3em] text-amber-glow uppercase light:text-amber-ink">
            TV series catalog
          </p>
          <ThemeToggle />
        </div>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl light:text-navy-950">
          Watch<span className="text-amber-glow light:text-amber-ink">Next</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg light:text-slate-600">
          Highest-rated picks from the first page of the TVmaze show index.
        </p>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 sm:px-6 lg:px-8">
        <label className="mb-8 block w-full max-w-xl">
          <span className="sr-only">Search TV shows</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const value = e.target.value
              if (value.trim() !== trimmed) {
                setSearch(null)
              }
              setQuery(value)
            }}
            placeholder="Search TV shows by title…"
            className="w-full rounded-xl bg-navy-900 px-4 py-3 text-base text-white ring-1 ring-white/10 placeholder:text-slate-400 focus:ring-2 focus:ring-amber-glow focus:outline-none light:bg-white light:text-navy-950 light:ring-navy-950/15 light:placeholder:text-slate-500 light:focus:ring-amber-ink"
          />
        </label>

        {view.status === 'loading' && (
          <div role="status" className="flex flex-col items-center gap-4 py-24 text-slate-300 light:text-slate-600">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-amber-glow light:border-navy-950/10 light:border-t-amber-ink" />
            <span>{searching ? 'Searching shows…' : 'Loading shows…'}</span>
          </div>
        )}

        {view.status === 'error' && (
          <div
            role="alert"
            className="mx-auto max-w-lg rounded-xl border border-amber-glow/30 bg-navy-900 p-6 text-center light:border-amber-ink/30 light:bg-white"
          >
            <h2 className="font-display text-2xl font-semibold text-white light:text-navy-950">Something went wrong</h2>
            <p className="mt-2 text-slate-300 light:text-slate-600">
              {searching
                ? "We couldn't search TVmaze right now. Please edit your search to try again."
                : "We couldn't load shows from TVmaze right now. Please try again later."}
            </p>
          </div>
        )}

        {view.status === 'success' && searching && view.shows.length === 0 && (
          <p role="status" className="py-24 text-center text-lg text-slate-300 light:text-slate-600">
            No shows found
          </p>
        )}

        {view.status === 'success' && view.shows.length > 0 && (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
            {view.shows.map((show) => (
              <li key={show.id} className="flex">
                <ShowCard show={show} onSelect={() => setSelected(show)} />
              </li>
            ))}
          </ul>
        )}

        {selected && <ShowModal show={selected} onClose={() => setSelected(null)} />}
      </main>

      <footer className="border-t border-white/5 py-6 text-center text-sm text-slate-400 light:border-navy-950/10 light:text-slate-600">
        Data provided by{' '}
        <a
          href="https://www.tvmaze.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amber-glow underline-offset-4 hover:underline light:text-amber-ink"
        >
          TVmaze
        </a>
      </footer>
    </div>
  )
}
