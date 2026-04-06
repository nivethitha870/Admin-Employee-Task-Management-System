const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized: missing token' })
  }

  try {
    const secret = process.env.JWT_SECRET
    if (!secret) throw new Error('JWT_SECRET is required')
    const decoded = jwt.verify(token, secret)
    req.user = decoded
    return next()
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized: invalid token' })
  }
}

module.exports = authMiddleware

