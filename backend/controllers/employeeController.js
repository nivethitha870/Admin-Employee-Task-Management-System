const employeeService = require('../services/employeeService')

async function register(req, res) {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email, password are required' })

  const result = await employeeService.registerEmployee({ name, email, password })
  if (!result.ok && result.reason === 'DUPLICATE_EMAIL') return res.status(409).json({ message: 'Email already exists' })
  return res.status(201).json(result)
}

async function login(req, res) {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

  const result = await employeeService.employeeLogin({ email, password })
  if (!result.ok && result.reason === 'NOT_APPROVED') return res.status(403).json({ message: 'Account pending approval' })
  if (!result.ok) return res.status(401).json({ message: 'Invalid credentials' })
  return res.json({ token: result.token, user: result.user })
}

async function myTasks(req, res) {
  const status = req.query.status ? String(req.query.status) : ''
  const q = req.query.q ? String(req.query.q) : ''
  const tasks = await employeeService.getMyTasks({ employeeId: req.user.id, status, q })
  return res.json({ tasks })
}

async function updateTask(req, res) {
  const { id } = req.params
  const { status } = req.body || {}
  if (!status) return res.status(400).json({ message: 'status is required' })

  const result = await employeeService.updateMyTask({ employeeId: req.user.id, taskId: id, status })
  if (!result.ok && result.reason === 'NOT_FOUND') return res.status(404).json({ message: 'Task not found' })
  if (!result.ok && result.reason === 'INVALID_STATUS') return res.status(400).json({ message: 'Invalid status' })

  return res.json({
    task: {
      id: result.task._id,
      status: result.task.status,
      progress: result.task.progress,
      updatedAt: result.task.updatedAt,
    },
  })
}

module.exports = { register, login, myTasks, updateTask }

