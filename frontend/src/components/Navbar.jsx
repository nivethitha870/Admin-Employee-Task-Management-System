import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-xl px-3 py-2 text-sm font-medium transition ${
          isActive
            ? 'bg-white/70 text-slate-900 shadow-sm dark:bg-slate-950/60 dark:text-white'
            : 'text-slate-700 hover:bg-white/50 dark:text-slate-200 dark:hover:bg-slate-950/40'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const nav = useNavigate()
  const location = useLocation()

  const links = useMemo(
    () => [
      { to: '/', label: 'Home' },
      { to: '#features', label: 'Features' },
    ],
    []
  )

  useEffect(() => {
    function onDown(e) {
      if (!open) return
      const el = menuRef.current
      if (!el) return
      if (el.contains(e.target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  function scrollToId(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleSectionClick(id) {
    if (location.pathname !== '/') {
      nav('/')
      window.setTimeout(() => scrollToId(id), 0)
      return
    }
    scrollToId(id)
  }

  return (
    <div className="sticky top-0 z-40 border-b border-white/30 bg-gradient-to-r from-indigo-50/70 via-violet-50/70 to-fuchsia-50/70 backdrop-blur dark:border-slate-800/60 dark:from-slate-950/70 dark:via-slate-950/70 dark:to-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="group flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 shadow-md transition group-hover:scale-[1.02]" />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Task Management Pro</div>
            <div className="text-xs text-slate-600 dark:text-slate-300">Admin + Employee</div>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) =>
            l.to.startsWith('#') ? (
              <button
                key={l.to}
                type="button"
                onClick={() => handleSectionClick(l.to.slice(1))}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white/50 dark:text-slate-200 dark:hover:bg-slate-950/40"
              >
                {l.label}
              </button>
            ) : (
              <NavItem key={l.to} to={l.to}>
                {l.label}
              </NavItem>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
            >
              Login
              <ChevronDown className="h-4 w-4 opacity-90" />
            </button>

            {open ? (
              <div
                className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950"
              >
                <Link
                  to="/admin/login"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  Admin Login
                </Link>
                <Link
                  to="/employee/login"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  Employee Login
                </Link>
                <Link
                  to="/employee/register"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  Register
                </Link>
              </div>
            ) : null}
          </div>

          <Link
            to="/employee/register"
            className="hidden rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-950 md:inline-flex"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  )
}

