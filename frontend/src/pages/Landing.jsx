import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Timer, CheckCircle2, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const heroWrap = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55 },
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="group rounded-2xl border border-white/30 bg-white/60 p-5 shadow-md backdrop-blur transition dark:border-slate-800/60 dark:bg-slate-950/30"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-3 text-white shadow-sm transition group-hover:scale-[1.02]">
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      </div>
      <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">{desc}</div>
    </motion.div>
  )
}

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="absolute left-1/2 top-[520px] h-96 w-[520px] -translate-x-1/2 rounded-full bg-violet-400/10 blur-3xl" />
      </div>
      <Navbar />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 md:pt-20">
        <section className="grid items-center gap-12 md:grid-cols-2">
          <motion.div {...heroWrap} className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-200">
              <Sparkles className="h-4 w-4" />
              SaaS-grade Admin & Employee Task System
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-6xl">
              Manage Employees &amp; Tasks Efficiently
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:mx-0 md:text-lg">
              Modern task management platform for organizations. Approvals, assignments, progress tracking, deadlines,
              analytics, and audit logs—all in one place.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/admin/login"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/15 transition hover:opacity-95"
                >
                  Admin Login
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/employee/login"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-100 dark:hover:bg-slate-950"
                >
                  Employee Login
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/employee/register"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/40 px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-white/70 dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-100 dark:hover:bg-slate-950/40"
                >
                  Register
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-400/20 via-violet-400/20 to-fuchsia-400/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/30 bg-white/60 p-6 shadow-xl backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/30 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Approvals
                  </div>
                  <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">RBAC</div>
                  <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Admin approves employees before they can log in.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/30 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Progress
                  </div>
                  <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">0/50/100</div>
                  <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Pending → In Progress → Completed with UI progress bars.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/30 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Deadlines
                  </div>
                  <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Alerts</div>
                  <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Deadline warnings: &lt;2 days red, &lt;5 days orange.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/30 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Audit
                  </div>
                  <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Activity</div>
                  <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Task assigned, status updated, employee approved.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="mt-16 scroll-mt-24 md:mt-20">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
            <div className="text-center md:text-left">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Features
              </div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-4xl">
                Built for real workflows
              </div>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 md:mx-0 md:text-base">
                Assign tasks with deadlines and priorities, track progress with consistent status mapping, and keep a clean audit trail.
              </p>
            </div>
          </motion.div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Timer} title="Task tracking" desc="Priorities, deadlines, progress, and status flows." />
            <FeatureCard icon={ShieldCheck} title="Admin control" desc="Approve employees, assign tasks, and audit events." />
            <FeatureCard icon={CheckCircle2} title="Progress tracking" desc="Progress bars that match your status system." />
            <FeatureCard icon={Sparkles} title="Deadline alerts" desc="Visual warnings for near-due work items." />
          </div>
        </section>

        <footer className="mt-16 border-t border-white/30 py-10 text-sm text-slate-600 dark:border-slate-800/60 dark:text-slate-300">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <span><c>© {new Date().getFullYear()} </c></span>
            <span>Task management pro</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

