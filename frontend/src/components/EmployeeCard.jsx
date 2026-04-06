import React from 'react'
import { CheckCircle2, Clock, Mail } from 'lucide-react'

function avatarUrl(name) {
  const safe = encodeURIComponent(name || 'User')
  return `https://ui-avatars.com/api/?name=${safe}&background=7c3aed&color=fff&rounded=true&size=64`
}

export default function EmployeeCard({ employee, onApprove }) {
  const approved = employee.isApproved
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex items-center gap-3">
        <img
          src={avatarUrl(employee.name)}
          alt={employee.name}
          className="h-10 w-10 rounded-full ring-2 ring-white/60 dark:ring-slate-900"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">{employee.name}</div>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <Mail className="h-3.5 w-3.5" />
            <span className="truncate">{employee.email}</span>
          </div>
        </div>
        <div>
          {approved ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approved
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              Pending
            </span>
          )}
        </div>
      </div>
      {!approved ? (
        <button
          type="button"
          onClick={() => onApprove(employee)}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
        >
          Approve employee
        </button>
      ) : null}
    </div>
  )
}

