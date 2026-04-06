const Activity = require('../models/Activity')

async function listActivities({ limit = 50 }) {
  const items = await Activity.find({}).sort({ createdAt: -1 }).limit(Math.min(200, Math.max(1, limit))).lean()
  return items.map((a) => ({
    id: a._id,
    user: a.user,
    action: a.action,
    task: a.task,
    timestamp: a.createdAt,
  }))
}

module.exports = { listActivities }

