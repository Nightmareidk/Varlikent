import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'
import { requireRole } from '../middleware/checkPermission.js'

const router = express.Router()

// GET /api/users
router.get('/', protect, requireRole('owner'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password')
    res.json({ success: true, count: users.length, users })
  } catch (err) {
    next(err)
  }
})

// GET /api/users/favourites - MUST be before /:id
router.get('/favourites', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('favourites')
    res.json({ success: true, favourites: user.favourites })
  } catch (err) {
    next(err)
  }
})

// POST /api/users/favourites/:propertyId
router.post('/favourites/:propertyId', protect, async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { favourites: req.params.propertyId } },
      { new: true }
    ).select('-password')
    res.json({ success: true, favourites: user.favourites })
  } catch (err) {
    next(err)
  }
})

// DELETE /api/users/favourites/:propertyId
router.delete('/favourites/:propertyId', protect, async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { favourites: req.params.propertyId } },
      { new: true }
    ).select('-password')
    res.json({ success: true, favourites: user.favourites })
  } catch (err) {
    next(err)
  }
})

// PUT /api/users/:id/role
router.put('/:id/role', protect, requireRole('owner'), async (req, res, next) => {
  try {
    const target = await User.findById(req.params.id)
    if (!target) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    if (target.role === 'owner') {
      return res.status(403).json({ success: false, message: 'Cannot change the role of another owner' })
    }

    target.role = req.body.role
    await target.save()

    const userObj = target.toObject()
    delete userObj.password
    res.json({ success: true, user: userObj })
  } catch (err) {
    next(err)
  }
})

// PUT /api/users/:id/permissions
router.put('/:id/permissions', protect, requireRole('owner'), async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { permissions: req.body.permissions },
      { new: true, runValidators: true }
    ).select('-password')
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    res.json({ success: true, user })
  } catch (err) {
    next(err)
  }
})

// DELETE /api/users/:id
router.delete('/:id', protect, requireRole('owner'), async (req, res, next) => {
  try {
    const target = await User.findById(req.params.id)
    if (!target) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    if (target.role === 'owner') {
      return res.status(403).json({ success: false, message: 'Cannot deactivate an owner account' })
    }

    target.isActive = false
    await target.save()

    res.json({ success: true, message: 'User deactivated' })
  } catch (err) {
    next(err)
  }
})

export default router
