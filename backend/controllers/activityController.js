const activityService = require('../services/activityService')

async function list(req, res) {
  const limit = req.query.limit ? Number(req.query.limit) : 50
  const activities = await activityService.listActivities({ limit })
  return res.json({ activities })
}

module.exports = { list }

