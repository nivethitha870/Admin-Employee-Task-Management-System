const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const connectDB = require('./config/db')
const ensureDefaultAdmin = require('./seed/ensureDefaultAdmin')
const adminRoutes = require('./routes/adminRoutes')
const employeeRoutes = require('./routes/employeeRoutes')
const activityRoutes = require('./routes/activityRoutes')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

dotenv.config()

async function bootstrap() {
  await connectDB()
  await ensureDefaultAdmin()

  const app = express()

  app.use(
    cors({
      origin: true,
      credentials: true,
    })
  )
  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (req, res) => res.json({ ok: true }))

  app.use('/api/admin', adminRoutes)
  app.use('/api/employee', employeeRoutes)
  app.use('/api/activities', activityRoutes)

  app.use(notFound)
  app.use(errorHandler)

  const port = process.env.PORT || 5000
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API running on port ${port}`)
  })
}

bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Fatal startup error:', err)
  process.exit(1)
})

