const express = require('express')
const activityController = require('../controllers/activityController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.get('/', authMiddleware, roleMiddleware(['admin']), activityController.list)

module.exports = router

