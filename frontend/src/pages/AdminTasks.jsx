import React, { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../utils/api'
import Sidebar from '../components/Sidebar'
import Loader from '../components/Loader'
import ConfirmModal from '../components/ConfirmModal'
import { clearAuth } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

function TaskRow({ task }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">{task.title}</div>
          {task.description ? (
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{task.description}</div>
          ) : null}
          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Assigned to: <span className="font-semibold">{task.assignedTo?.email || '—'}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {task.priority}
          </span>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">
            {task.status} • {task.progress}%
          </span>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600"
          style={{ width: `${task.progress}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Deadline: {new Date(task.deadline).toLocaleDateString()}
      </div>
    </div>
  )
}

export default function AdminTasks() {
  const nav = useNavigate()
  const [loading, setLoading] = useState(true)
  const [employees, setEmployees] = useState([])
  const [tasks, setTasks] = useState([])
  const [confirmLogout, setConfirmLogout] = useState(false)

  const [employeeId, setEmployeeId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [deadline, setDeadline] = useState('')
  const [assigning, setAssigning] = useState(false)

  const approvedEmployees = useMemo(() => employees.filter((e) => e.isApproved), [employees])

  async function load() {
    setLoading(true)
    try {
      const [e, t] = await Promise.all([api.get('/admin/employees'), api.get('/admin/tasks')])
      setEmployees(e.data.employees || [])
      setTasks(t.data.tasks || [])
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function assign(e) {
    e.preventDefault()
    if (!employeeId) return toast.error('Select an approved employee')
    if (!title.trim()) return toast.error('Title is required')
    if (!deadline) return toast.error('Deadline is required')

    setAssigning(true)
    try {
      await api.post('/admin/tasks/assign', { employeeId, title, description, priority, deadline })
      toast.success('Task assigned')
      setTitle('')
      setDescription('')
      setPriority('Medium')
      setDeadline('')
      await load()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Assign failed')
    } finally {
      setAssigning(false)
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/60 p-5 shadow-md backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Admin
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Tasks</div>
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
          <main className="flex-1 space-y-6 pb-16">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Assign task</div>
              <form onSubmit={assign} className="mt-4 grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Employee</label>
                  <select
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="">Select approved employee…</option>
                    {approvedEmployees.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} — {e.email}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">Deadline</label>
                  <input
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    type="date"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    required
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={assigning}
                    className="w-full rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
                  >
                    {assigning ? 'Assigning…' : 'Assign task'}
                  </button>
                </div>
              </form>
            </div>

            {loading ? (
              <Loader label="Loading tasks…" />
            ) : tasks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-300">
                No tasks yet.
              </div>
            ) : (
              <div className="grid gap-4">
                {tasks.map((t) => (
                  <TaskRow key={t.id} task={t} />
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

