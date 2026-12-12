import type { Show } from '../api'

const PLACEHOLDER = '/poster-placeholder.svg'

export default function ShowCard({ show }: { show: Show }) {
  const noPosterAlt = `No poster available for ${show.name}`
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-xl bg-navy-900 ring-1 ring-white/5 transition hover:-translate-y-1 hover:ring-amber-glow/40 light:bg-white light:shadow-sm light:ring-navy-950/10 light:hover:ring-amber-ink/40">
      <div className="aspect-[2/3] overflow-hidden bg-navy-800 light:bg-slate-200">
        <img
          src={show.image ?? PLACEHOLDER}
          alt={show.image ? `${show.name} poster` : noPosterAlt}
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.src.endsWith(PLACEHOLDER)) {
              e.currentTarget.src = PLACEHOLDER
              e.currentTarget.alt = noPosterAlt
            }
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h2 className="line-clamp-2 font-display text-base leading-snug font-semibold text-white sm:text-lg light:text-navy-950">
          {show.name}
        </h2>
        <div className="mt-auto flex items-center justify-between gap-2 text-sm">
          <span className="text-slate-400 light:text-slate-600">{show.year ?? 'Unknown'}</span>
          {show.rating !== null ? (
            <span className="rounded-full bg-amber-glow/15 px-2 py-0.5 font-semibold text-amber-glow light:text-amber-ink">
              ★ {show.rating.toFixed(1)}
            </span>
          ) : (
            <span className="text-xs text-slate-400 light:text-slate-600">Not rated</span>
          )}
        </div>
      </div>
    </article>
  )
}
