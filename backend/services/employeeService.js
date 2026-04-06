const Employee = require('../models/Employee')
const Task = require('../models/Task')
const Activity = require('../models/Activity')
const generateToken = require('../utils/generateToken')

async function registerEmployee({ name, email, password }) {
  const normalizedEmail = email.toLowerCase().trim()
  const existing = await Employee.findOne({ email: normalizedEmail })
  if (existing) return { ok: false, reason: 'DUPLICATE_EMAIL' }

  const passwordHash = await Employee.hashPassword(password)
  const employee = await Employee.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    isApproved: false,
    approvedAt: null,
  })

  return {
    ok: true,
    employee: {
      id: employee._id,
      name: employee.name,
      email: employee.email,
      isApproved: employee.isApproved,
    },
  }
}

async function employeeLogin({ email, password }) {
  const employee = await Employee.findOne({ email: email.toLowerCase().trim() })
  if (!employee) return { ok: false, reason: 'INVALID_LOGIN' }
  if (!employee.isApproved) return { ok: false, reason: 'NOT_APPROVED' }

  const ok = await employee.matchPassword(password)
  if (!ok) return { ok: false, reason: 'INVALID_LOGIN' }

  const token = generateToken({
    id: employee._id,
    role: 'employee',
    email: employee.email,
    name: employee.name,
  })
  return { ok: true, token, user: { id: employee._id, role: 'employee', email: employee.email, name: employee.name } }
}

async function getMyTasks({ employeeId, status, q }) {
  const filter = { assignedTo: employeeId }
  if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) filter.status = status
  if (q) {
    const re = new RegExp(q, 'i')
    filter.$or = [{ title: re }, { description: re }]
  }

  const tasks = await Task.find(filter).sort({ deadline: 1, createdAt: -1 }).lean()
  return tasks.map((t) => ({
    id: t._id,
    title: t.title,
    description: t.description,
    priority: t.priority,
    deadline: t.deadline,
    status: t.status,
    progress: t.progress,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }))
}

async function updateMyTask({ employeeId, taskId, status }) {
  const task = await Task.findOne({ _id: taskId, assignedTo: employeeId })
  if (!task) return { ok: false, reason: 'NOT_FOUND' }

  if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
    return { ok: false, reason: 'INVALID_STATUS' }
  }

  task.status = status
  task.progress = status === 'Pending' ? 0 : status === 'In Progress' ? 50 : 100
  await task.save()

  await Activity.create({
    user: { id: employeeId, role: 'employee', name: 'Employee', email: 'employee' },
    action: `Status updated to ${task.status}`,
    task: task._id,
  })

  return { ok: true, task }
}

module.exports = { registerEmployee, employeeLogin, getMyTasks, updateMyTask }

