import { useEffect, useId, useRef } from 'react'
import type { Show } from '../api'
import { PLACEHOLDER } from './ShowCard'

export default function ShowModal({ show, onClose }: { show: Show; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pressedBackdropRef = useRef(false)
  const titleId = useId()
  const noPosterAlt = `No poster available for ${show.name}`
  const src = show.poster ?? show.image

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => {
        pressedBackdropRef.current = e.target === e.currentTarget
      }}
      onClick={(e) => {
        if (pressedBackdropRef.current && e.target === e.currentTarget) {
          e.currentTarget.close()
        }
      }}
      className="m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-3xl flex-col overflow-hidden rounded-2xl bg-navy-900 text-slate-100 ring-1 ring-white/10 open:flex backdrop:bg-navy-950/80 backdrop:backdrop-blur-sm light:bg-white light:text-navy-950 light:ring-navy-950/10 light:backdrop:bg-navy-950/40"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={() => dialogRef.current?.close()}
        className="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-navy-950/70 text-slate-200 ring-1 ring-white/15 transition hover:ring-amber-glow/60 focus-visible:ring-2 focus-visible:ring-amber-glow focus-visible:outline-none light:bg-white/90 light:text-navy-950 light:ring-navy-950/15 light:hover:ring-amber-ink/60 light:focus-visible:ring-amber-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>
      <div className="min-h-0 overflow-y-auto rounded-2xl p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-glow sm:p-8 light:focus-visible:outline-amber-ink">
        <div className="grid gap-6 sm:grid-cols-[240px_1fr] sm:gap-8">
          <div className="mx-auto aspect-[2/3] w-40 overflow-hidden rounded-xl bg-navy-800 sm:w-full light:bg-slate-200">
            <img
              src={src ?? PLACEHOLDER}
              alt={src ? `${show.name} poster` : noPosterAlt}
              onError={(e) => {
                const img = e.currentTarget
                if (show.image && img.getAttribute('src') === show.poster) {
                  img.src = show.image
                } else if (!img.src.endsWith(PLACEHOLDER)) {
                  img.src = PLACEHOLDER
                  img.alt = noPosterAlt
                }
              }}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h2
              id={titleId}
              className="pr-10 font-display text-3xl leading-tight font-semibold text-white sm:text-4xl light:text-navy-950"
            >
              {show.name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-slate-400 light:text-slate-600">{show.year ?? 'Unknown'}</span>
              {show.rating !== null ? (
                <span className="rounded-full bg-amber-glow/15 px-2 py-0.5 font-semibold text-amber-glow light:text-amber-ink">
                  ★ {show.rating.toFixed(1)}
                </span>
              ) : (
                <span className="text-xs text-slate-400 light:text-slate-600">Not rated</span>
              )}
            </div>
            {show.genres.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {show.genres.map((genre) => (
                  <li
                    key={genre}
                    className="rounded-full px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/15 light:text-navy-950 light:ring-navy-950/15"
                  >
                    {genre}
                  </li>
                ))}
              </ul>
            )}
            {show.summary && (
              <p className="whitespace-pre-line leading-relaxed text-slate-300 light:text-slate-600">{show.summary}</p>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
