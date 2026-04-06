import React, { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../utils/api'
import Sidebar from '../components/Sidebar'
import TaskCard from '../components/TaskCard'
import Loader from '../components/Loader'
import Skeleton from '../components/Skeleton'
import ConfirmModal from '../components/ConfirmModal'
import { clearAuth, getAuthUser } from '../utils/auth'
import { exportTasksToCsv } from '../utils/csvExport'
import { useNavigate } from 'react-router-dom'

const TABS = ['All', 'Pending', 'In Progress', 'Completed']

export default function EmployeeDashboard() {
  const nav = useNavigate()
  const me = getAuthUser()
  const [loading, setLoading] = useState(true)
  const [tasks, setTasks] = useState([])
  const [tab, setTab] = useState('All')
  const [q, setQ] = useState('')
  const [confirmLogout, setConfirmLogout] = useState(false)

  const filtered = useMemo(() => {
    const search = q.trim().toLowerCase()
    return tasks.filter((t) => {
      const okTab = tab === 'All' ? true : t.status === tab
      const okSearch = !search ? true : t.title.toLowerCase().includes(search) || (t.description || '').toLowerCase().includes(search)
      return okTab && okSearch
    })
  }, [tasks, tab, q])

  async function load() {
    setLoading(true)
    try {
      const params = {}
      if (tab !== 'All') params.status = tab
      if (q.trim()) params.q = q.trim()
      const { data } = await api.get('/employee/tasks', { params })
      setTasks(data.tasks || [])
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab])

  async function updateStatus(task, status) {
    try {
      await api.put(`/employee/tasks/${task.id}`, { status })
      toast.success('Status updated')
      await load()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Update failed')
    }
  }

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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Employee Dashboard
                </div>
                <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                  Welcome{me?.name ? `, ${me.name}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportTasksToCsv(tasks)}
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950"
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmLogout(true)}
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold shadow-sm transition ${
                      tab === t
                        ? 'border-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white'
                        : 'border-slate-200 bg-white/70 text-slate-800 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search tasks…"
                  className="w-64 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950/40 dark:text-white"
                />
                <button
                  type="button"
                  onClick={load}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-6">
          <Sidebar mode="employee" />
          <main className="flex-1 pb-16">
            {loading ? (
              <div className="grid gap-4">
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-300">
                No tasks assigned yet.
              </div>
            ) : (
              <div className="grid gap-4">
                {filtered.map((t) => (
                  <TaskCard key={t.id} task={t} onUpdateStatus={updateStatus} />
                ))}
              </div>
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

