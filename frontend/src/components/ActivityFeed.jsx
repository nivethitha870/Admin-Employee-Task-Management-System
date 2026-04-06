import React from 'react'
import { Clock } from 'lucide-react'

function formatTime(iso) {
  const d = new Date(iso)
  return d.toLocaleString()
}

export default function ActivityFeed({ activities }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-900 dark:text-white">Recent activity</div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Clock className="h-4 w-4" />
          Live audit trail
        </div>
      </div>
      <div className="mt-3 space-y-3">
        {(activities || []).length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
            No activity yet.
          </div>
        ) : (
          (activities || []).slice(0, 8).map((a) => (
            <div key={a.id} className="flex items-start gap-3">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600" />
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{a.action}</div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{formatTime(a.timestamp)}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

