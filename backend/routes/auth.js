import express from 'express'
import jwt from 'jsonwebtoken'
import { body, validationResult } from 'express-validator'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

// POST /api/auth/register
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
      }

      const { name, email, password } = req.body

      const existing = await User.findOne({ email })
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already in use' })
      }

      const user = await User.create({ name, email, password, role: 'user' })
      const token = signToken(user._id)

      const userObj = user.toObject()
      delete userObj.password

      res.status(201).json({ success: true, token, user: userObj })
    } catch (err) {
      next(err)
    }
  }
)

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
      }

      const { email, password } = req.body

      const user = await User.findOne({ email })
      if (!user || !user.password) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
      }

      const isMatch = await user.comparePassword(password)
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
      }

      const token = signToken(user._id)
      const userObj = user.toObject()
      delete userObj.password

      res.json({ success: true, token, user: userObj })
    } catch (err) {
      next(err)
    }
  }
)

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user })
})

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out' })
})

// POST /api/auth/google
router.post('/google', (req, res) => {
  res.json({ message: 'Google OAuth - configure CLIENT_ID in .env' })
})

// POST /api/auth/apple
router.post('/apple', (req, res) => {
  res.json({ message: 'Apple OAuth - configure APPLE_CLIENT_ID in .env' })
})

// POST /api/auth/microsoft
router.post('/microsoft', (req, res) => {
  res.json({ message: 'Microsoft OAuth - configure MS_CLIENT_ID in .env' })
})

export default router
