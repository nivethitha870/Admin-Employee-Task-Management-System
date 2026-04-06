const jwt = require('jsonwebtoken')

function generateToken(payload) {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is required')
  return jwt.sign(payload, secret, { expiresIn: '1d' })
}

module.exports = generateToken

