import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../utils/api'
import Sidebar from '../components/Sidebar'
import Loader from '../components/Loader'
import ActivityFeed from '../components/ActivityFeed'
import ConfirmModal from '../components/ConfirmModal'
import { clearAuth } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function AdminActivities() {
  const nav = useNavigate()
  const [loading, setLoading] = useState(true)
  const [activities, setActivities] = useState([])
  const [confirmLogout, setConfirmLogout] = useState(false)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      try {
        const { data } = await api.get('/activities?limit=120')
        if (!mounted) return
        setActivities(data.activities || [])
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load activity logs')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => {
      mounted = false
    }
  }, [])

  function doLogout() {
    clearAuth()
    toast.success('Logged out')
    nav('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4">
        <div className="pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/60 p-5 shadow-md backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Admin
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Activity Logs</div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-6">
          <Sidebar mode="admin" />
          <main className="flex-1 pb-16">
            {loading ? <Loader label="Loading activity logs…" /> : <ActivityFeed activities={activities} />}
          </main>
        </div>
      </div>

      <ConfirmModal
        open={confirmLogout}
        title="Logout"
        description="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        danger
        onCancel={() => setConfirmLogout(false)}
        onConfirm={doLogout}
      />
    </div>
  )
}

