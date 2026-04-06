const mongoose = require('mongoose')

const activitySchema = new mongoose.Schema(
  {
    user: {
      id: { type: mongoose.Schema.Types.ObjectId, required: true },
      role: { type: String, enum: ['admin', 'employee'], required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
    },
    action: { type: String, required: true, trim: true },
    task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', default: null },
  },
  { timestamps: true }
)

activitySchema.index({ createdAt: -1 })

module.exports = mongoose.model('Activity', activitySchema)

