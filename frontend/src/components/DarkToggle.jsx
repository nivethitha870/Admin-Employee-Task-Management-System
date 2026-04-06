import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const KEY = 'aets_theme_v1'

function applyTheme(mode) {
  document.documentElement.classList.toggle('dark', mode === 'dark')
}

export default function DarkToggle() {
  const [mode, setMode] = useState(() => localStorage.getItem(KEY) || 'light')

  useEffect(() => {
    localStorage.setItem(KEY, mode)
    applyTheme(mode)
  }, [mode])

  useEffect(() => {
    applyTheme(mode)
  }, [])

  const isDark = mode === 'dark'

  return (
    <button
      type="button"
      onClick={() => setMode(isDark ? 'light' : 'dark')}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm font-medium text-slate-800 shadow-sm backdrop-blur transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-950"
      aria-label="Toggle dark mode"
    >
      {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span className="hidden sm:inline">{isDark ? 'Dark → Light' : 'Light → Dark'}</span>
    </button>
  )
}

