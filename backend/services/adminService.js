const Admin = require('../models/Admin')
const Employee = require('../models/Employee')
const Task = require('../models/Task')
const Activity = require('../models/Activity')
const generateToken = require('../utils/generateToken')

async function adminLogin({ email, password }) {
  const admin = await Admin.findOne({ email: email.toLowerCase().trim() })
  if (!admin) return null
  const ok = await admin.matchPassword(password)
  if (!ok) return null

  const token = generateToken({ id: admin._id, role: 'admin', email: admin.email, name: admin.name })
  return {
    token,
    user: { id: admin._id, role: 'admin', email: admin.email, name: admin.name },
  }
}

async function listEmployees({ q }) {
  const filter = {}
  if (q) {
    const re = new RegExp(q, 'i')
    filter.$or = [{ name: re }, { email: re }]
  }
  const employees = await Employee.find(filter).sort({ createdAt: -1 }).lean()
  return employees.map((e) => ({
    id: e._id,
    name: e.name,
    email: e.email,
    isApproved: e.isApproved,
    approvedAt: e.approvedAt,
    createdAt: e.createdAt,
  }))
}

async function approveEmployee({ employeeId, adminUser }) {
  const employee = await Employee.findById(employeeId)
  if (!employee) return { ok: false, reason: 'NOT_FOUND' }
  if (employee.isApproved) return { ok: true, employee }

  employee.isApproved = true
  employee.approvedAt = new Date()
  await employee.save()

  await Activity.create({
    user: adminUser,
    action: `Employee approved: ${employee.email}`,
    task: null,
  })

  return { ok: true, employee }
}

async function assignTask({ adminId, employeeId, title, description, priority, deadline }) {
  const employee = await Employee.findById(employeeId)
  if (!employee) return { ok: false, reason: 'EMPLOYEE_NOT_FOUND' }
  if (!employee.isApproved) return { ok: false, reason: 'EMPLOYEE_NOT_APPROVED' }

  const task = await Task.create({
    title,
    description: description || '',
    priority,
    deadline,
    status: 'Pending',
    progress: 0,
    assignedTo: employee._id,
    assignedBy: adminId,
  })

  const admin = await Admin.findById(adminId)
  if (admin) {
    await Activity.create({
      user: { id: admin._id, role: 'admin', name: admin.name, email: admin.email },
      action: `Task assigned to ${employee.email}`,
      task: task._id,
    })
  }

  return { ok: true, task }
}

async function getAdminStats() {
  const [totalEmployees, approvedEmployees, pendingApprovals, totalTasks, completedTasks] = await Promise.all([
    Employee.countDocuments({}),
    Employee.countDocuments({ isApproved: true }),
    Employee.countDocuments({ isApproved: false }),
    Task.countDocuments({}),
    Task.countDocuments({ status: 'Completed' }),
  ])

  const tasksByStatus = await Task.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $project: { _id: 0, status: '$_id', count: 1 } },
  ])

  const tasksByProgress = await Task.aggregate([
    { $group: { _id: '$progress', count: { $sum: 1 } } },
    { $project: { _id: 0, progress: '$_id', count: 1 } },
    { $sort: { progress: 1 } },
  ])

  return {
    cards: { totalEmployees, approvedEmployees, pendingApprovals, totalTasks, completedTasks },
    charts: {
      completionPie: [
        { name: 'Completed', value: completedTasks },
        { name: 'Open', value: Math.max(0, totalTasks - completedTasks) },
      ],
      statusBreakdown: tasksByStatus,
      progressBreakdown: tasksByProgress,
    },
  }
}

async function listAllTasks() {
  const tasks = await Task.find({})
    .sort({ createdAt: -1 })
    .populate('assignedTo', 'name email isApproved')
    .lean()

  return tasks.map((t) => ({
    id: t._id,
    title: t.title,
    description: t.description,
    priority: t.priority,
    deadline: t.deadline,
    status: t.status,
    progress: t.progress,
    assignedTo: t.assignedTo
      ? { id: t.assignedTo._id, name: t.assignedTo.name, email: t.assignedTo.email, isApproved: t.assignedTo.isApproved }
      : null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }))
}

module.exports = {
  adminLogin,
  listEmployees,
  approveEmployee,
  assignTask,
  getAdminStats,
  listAllTasks,
}

