import React, { useMemo } from 'react'
import { CalendarClock, Flag } from 'lucide-react'
import { motion } from 'framer-motion'

function deadlineVariant(deadlineIso) {
  const deadline = new Date(deadlineIso)
  const ms = deadline.getTime() - Date.now()
  const days = ms / (1000 * 60 * 60 * 24)
  if (days < 2) return { label: '<2 days', cls: 'text-rose-700 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-300' }
  if (days < 5) return { label: '<5 days', cls: 'text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300' }
  return { label: 'On track', cls: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300' }
}

function priorityPill(priority) {
  if (priority === 'High') return 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
  if (priority === 'Medium') return 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
  return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
}

export default function TaskCard({ task, onUpdateStatus, showActions = true }) {
  const deadlineTag = useMemo(() => deadlineVariant(task.deadline), [task.deadline])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">{task.title}</div>
          {task.description ? (
            <div className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{task.description}</div>
          ) : null}
        </div>
        <div className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${priorityPill(task.priority)}`}>
          <span className="inline-flex items-center gap-1">
            <Flag className="h-3.5 w-3.5" />
            {task.priority}
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-slate-800 dark:bg-slate-950/30">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Status</span>
            <span className="font-semibold">{task.status}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 transition-all"
              style={{ width: `${task.progress}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">{task.progress}%</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-slate-800 dark:bg-slate-950/30">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="h-3.5 w-3.5" />
              Deadline
            </span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${deadlineTag.cls}`}>
              {deadlineTag.label}
            </span>
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
            {new Date(task.deadline).toLocaleDateString()}
          </div>
        </div>
      </div>

      {showActions ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {['Pending', 'In Progress', 'Completed'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onUpdateStatus(task, s)}
              className={`rounded-xl border px-3 py-2 text-sm font-semibold shadow-sm transition ${
                task.status === s
                  ? 'border-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white'
                  : 'border-slate-200 bg-white/70 text-slate-800 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-950'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      ) : null}
    </motion.div>
  )
}

