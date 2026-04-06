const express = require('express')
const employeeController = require('../controllers/employeeController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.post('/register', employeeController.register)
router.post('/login', employeeController.login)
router.get('/tasks', authMiddleware, roleMiddleware(['employee']), employeeController.myTasks)
router.put('/tasks/:id', authMiddleware, roleMiddleware(['employee']), employeeController.updateTask)

module.exports = router

