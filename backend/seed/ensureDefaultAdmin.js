const Admin = require('../models/Admin')

async function ensureDefaultAdmin() {
  const defaultEmail = 'admin@task.com'
  const existing = await Admin.findOne({ email: defaultEmail })
  if (existing) return

  const passwordHash = await Admin.hashPassword('admin123')
  await Admin.create({
    name: 'Platform Admin',
    email: defaultEmail,
    passwordHash,
    role: 'admin',
  })
  // eslint-disable-next-line no-console
  console.log('Default admin created: admin@task.com / admin123')
}

module.exports = ensureDefaultAdmin

