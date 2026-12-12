import { useState } from 'react'

type Theme = 'dark' | 'light'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.dataset.theme = next
        setTheme(next)
        try {
          localStorage.setItem('watchnext-theme', next)
        } catch {}
      }}
      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-900/60 px-3 py-1.5 text-sm font-semibold text-slate-200 ring-1 ring-white/15 transition hover:ring-amber-glow/60 focus-visible:ring-2 focus-visible:ring-amber-glow focus-visible:outline-none light:bg-white light:text-navy-950 light:ring-navy-950/15 light:hover:ring-amber-ink/60 light:focus-visible:ring-amber-ink"
    >
      {next === 'light' ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
        </svg>
      )}
      {next === 'light' ? 'Light' : 'Dark'}
    </button>
  )
}
