import React, { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../utils/api'
import Sidebar from '../components/Sidebar'
import EmployeeCard from '../components/EmployeeCard'
import Loader from '../components/Loader'
import ConfirmModal from '../components/ConfirmModal'
import { clearAuth } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function AdminEmployees() {
  const nav = useNavigate()
  const [loading, setLoading] = useState(true)
  const [employees, setEmployees] = useState([])
  const [q, setQ] = useState('')
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [approveTarget, setApproveTarget] = useState(null)

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return employees
    return employees.filter((e) => e.name.toLowerCase().includes(s) || e.email.toLowerCase().includes(s))
  }, [employees, q])

  async function load() {
    setLoading(true)
    try {
      const { data } = await api.get('/admin/employees')
      setEmployees(data.employees || [])
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load employees')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function approve(employee) {
    try {
      await api.put(`/admin/employees/${employee.id}/approve`)
      toast.success('Approval granted')
      await load()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Approval failed')
    } finally {
      setApproveTarget(null)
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
              <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Employees</div>
            </div>
            <div className="flex items-center gap-2">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search employees…"
                className="w-56 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-violet-400 dark:border-slate-800 dark:bg-slate-950/40 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setConfirmLogout(true)}
                className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-6">
          <Sidebar mode="admin" />
          <main className="flex-1 pb-16">
            {loading ? (
              <Loader label="Loading employees…" />
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-300">
                No employees found.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((e) => (
                  <EmployeeCard key={e.id} employee={e} onApprove={(emp) => setApproveTarget(emp)} />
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

      <ConfirmModal
        open={!!approveTarget}
        title="Approve employee"
        description={approveTarget ? `Approve ${approveTarget.email}?` : ''}
        confirmText="Approve"
        cancelText="Cancel"
        onCancel={() => setApproveTarget(null)}
        onConfirm={() => approve(approveTarget)}
      />
    </div>
  )
}

