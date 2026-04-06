import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, ListTodo, Activity, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

const linkBase =
  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-white/50 dark:hover:bg-slate-950/40'

function Item({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `${linkBase} ${
          isActive
            ? 'bg-white/70 text-slate-900 shadow-sm dark:bg-slate-950/60 dark:text-white'
            : 'text-slate-700 dark:text-slate-200'
        }`
      }
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </NavLink>
  )
}

export default function Sidebar({ mode = 'admin' }) {
  return (
    <motion.aside
      initial={{ x: -14, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className="sticky top-[68px] hidden h-[calc(100vh-68px)] w-64 shrink-0 border-r border-white/30 bg-white/30 p-4 backdrop-blur md:block dark:border-slate-800/60 dark:bg-slate-950/30"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 shadow-md" />
        <div className="leading-tight">
          <div className="text-sm font-semibold text-slate-900 dark:text-white">
            {mode === 'admin' ? 'Admin Console' : 'Employee Portal'}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-300">Task Management Pro</div>
        </div>
      </div>

      {mode === 'admin' ? (
        <div className="space-y-1">
          <Item to="/admin/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <Item to="/admin/employees" icon={Users} label="Employees" />
          <Item to="/admin/tasks" icon={ListTodo} label="Tasks" />
          <Item to="/admin/activities" icon={Activity} label="Activity Logs" />
        </div>
      ) : (
        <div className="space-y-1">
          <Item to="/employee/dashboard" icon={LayoutDashboard} label="My Dashboard" />
          <Item to="/employee/dashboard" icon={CheckCircle2} label="My Tasks" />
        </div>
      )}
    </motion.aside>
  )
}

