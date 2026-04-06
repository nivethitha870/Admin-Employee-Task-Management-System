const express = require('express')
const adminController = require('../controllers/adminController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.post('/login', adminController.loginAdmin)

router.get('/employees', authMiddleware, roleMiddleware(['admin']), adminController.getEmployees)
router.put('/employees/:id/approve', authMiddleware, roleMiddleware(['admin']), adminController.approveEmployee)
router.post('/tasks/assign', authMiddleware, roleMiddleware(['admin']), adminController.assignTask)
router.get('/tasks', authMiddleware, roleMiddleware(['admin']), adminController.getAllTasks)
router.get('/stats', authMiddleware, roleMiddleware(['admin']), adminController.getStats)

module.exports = router

