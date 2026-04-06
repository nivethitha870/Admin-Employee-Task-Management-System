import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../utils/api'
import { setAuth } from '../utils/auth'

export default function AdminLogin() {
  const nav = useNavigate()
  const [email, setEmail] = useState('admin@task.com')
  const [password, setPassword] = useState('admin123')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/admin/login', { email, password })
      setAuth(data)
      toast.success('Login success')
      nav('/admin/dashboard')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <Link to="/" className="text-sm font-semibold text-slate-900 dark:text-white">
          ← Back to landing
        </Link>
      </div>

      <div className="mx-auto max-w-md px-4 py-10">
        <div className="rounded-2xl border border-white/30 bg-white/70 p-6 shadow-xl backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Admin</div>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Sign in to Admin Portal</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Use your admin credentials to access analytics, approvals, assignments, and audit logs.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-5 text-sm text-slate-600 dark:text-slate-300">
            Employee?{' '}
            <Link to="/employee/login" className="font-semibold text-violet-700 dark:text-violet-300">
              Go to Employee Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

