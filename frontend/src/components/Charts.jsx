import React from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const PIE_COLORS = ['#7c3aed', '#2563eb', '#f43f5e', '#14b8a6', '#f59e0b']

export function TaskCompletionPie({ data }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">Task completion</div>
      <div className="mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <PieChart>
            <Pie data={data || []} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
              {(data || []).map((_, idx) => (
                <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function TaskProgressBars({ data }) {
  const mapped =
    (data || []).map((x) => ({
      label: x.progress === 0 ? '0 (Pending)' : x.progress === 50 ? '50 (In Progress)' : '100 (Completed)',
      count: x.count,
    })) || []

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">Task progress distribution</div>
      <div className="mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <BarChart data={mapped}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#7c3aed" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

