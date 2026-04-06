import React, { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Users, UserCheck, UserX, ListTodo, CheckCircle2 } from 'lucide-react'
import api from '../utils/api'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import { TaskCompletionPie, TaskProgressBars } from '../components/Charts'
import ActivityFeed from '../components/ActivityFeed'
import Loader from '../components/Loader'
import ConfirmModal from '../components/ConfirmModal'
import { clearAuth, getAuthUser } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const nav = useNavigate()
  const me = getAuthUser()
  const [stats, setStats] = useState(null)
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [confirmLogout, setConfirmLogout] = useState(false)

  const cards = stats?.cards
  const charts = stats?.charts

  const header = useMemo(
    () => (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Admin Dashboard
          </div>
          <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
            Welcome{me?.name ? `, ${me.name}` : ''}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setConfirmLogout(true)}
          className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950"
        >
          Logout
        </button>
      </div>
    ),
    [me?.name]
  )

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      try {
        const [s, a] = await Promise.all([api.get('/admin/stats'), api.get('/activities?limit=40')])
        if (!mounted) return
        setStats(s.data)
        setActivities(a.data.activities || [])
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load dashboard')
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
          <div className="rounded-2xl border border-white/30 bg-white/60 p-5 shadow-md backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
            {header}
          </div>
        </div>

        <div className="mt-6 flex gap-6">
          <Sidebar mode="admin" />
          <main className="flex-1 pb-16">
            {loading ? (
              <Loader label="Loading analytics…" />
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                  <StatsCard label="Total employees" value={cards?.totalEmployees ?? 0} icon={Users} />
                  <StatsCard label="Approved" value={cards?.approvedEmployees ?? 0} icon={UserCheck} />
                  <StatsCard label="Pending approvals" value={cards?.pendingApprovals ?? 0} icon={UserX} />
                  <StatsCard label="Total tasks" value={cards?.totalTasks ?? 0} icon={ListTodo} />
                  <StatsCard label="Completed tasks" value={cards?.completedTasks ?? 0} icon={CheckCircle2} />
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  <TaskCompletionPie data={charts?.completionPie || []} />
                  <TaskProgressBars data={charts?.progressBreakdown || []} />
                </div>

                <div className="mt-6">
                  <ActivityFeed activities={activities} />
                </div>
              </>
            )}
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

