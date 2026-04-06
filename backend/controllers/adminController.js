const adminService = require('../services/adminService')

async function loginAdmin(req, res) {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

  const result = await adminService.adminLogin({ email, password })
  if (!result) return res.status(401).json({ message: 'Invalid credentials' })
  return res.json(result)
}

async function getEmployees(req, res) {
  const q = req.query.q ? String(req.query.q) : ''
  const employees = await adminService.listEmployees({ q })
  return res.json({ employees })
}

async function approveEmployee(req, res) {
  const { id } = req.params
  const adminUser = req.user
    ? { id: req.user.id, role: 'admin', name: req.user.name || 'Admin', email: req.user.email || '' }
    : null

  const result = await adminService.approveEmployee({ employeeId: id, adminUser })
  if (!result.ok && result.reason === 'NOT_FOUND') return res.status(404).json({ message: 'Employee not found' })
  return res.json({
    employee: {
      id: result.employee._id,
      name: result.employee.name,
      email: result.employee.email,
      isApproved: result.employee.isApproved,
      approvedAt: result.employee.approvedAt,
    },
  })
}

async function assignTask(req, res) {
  const { employeeId, title, description, priority, deadline } = req.body || {}
  if (!employeeId || !title || !priority || !deadline) {
    return res.status(400).json({ message: 'employeeId, title, priority, deadline are required' })
  }
  if (!['Low', 'Medium', 'High'].includes(priority)) return res.status(400).json({ message: 'Invalid priority' })

  const result = await adminService.assignTask({
    adminId: req.user.id,
    employeeId,
    title,
    description,
    priority,
    deadline,
  })

  if (!result.ok && result.reason === 'EMPLOYEE_NOT_FOUND') return res.status(404).json({ message: 'Employee not found' })
  if (!result.ok && result.reason === 'EMPLOYEE_NOT_APPROVED') {
    return res.status(400).json({ message: 'Employee not approved yet' })
  }

  return res.status(201).json({
    task: {
      id: result.task._id,
      title: result.task.title,
      description: result.task.description,
      priority: result.task.priority,
      deadline: result.task.deadline,
      status: result.task.status,
      progress: result.task.progress,
      assignedTo: result.task.assignedTo,
      createdAt: result.task.createdAt,
    },
  })
}

async function getStats(req, res) {
  const stats = await adminService.getAdminStats()
  return res.json(stats)
}

async function getAllTasks(req, res) {
  const tasks = await adminService.listAllTasks()
  return res.json({ tasks })
}

module.exports = { loginAdmin, getEmployees, approveEmployee, assignTask, getStats, getAllTasks }

