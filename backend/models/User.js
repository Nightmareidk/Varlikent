import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  role: { type: String, enum: ['owner', 'admin', 'user'], default: 'user' },
  permissions: {
    type: [String],
    enum: [
      'add_listing',
      'edit_listing',
      'delete_listing',
      'view_contacts',
      'reply_contacts',
      'manage_images',
      'mark_featured',
      'manage_rentals',
      'manage_sales',
    ],
    default: [],
  },
  favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
  googleId: { type: String },
  microsoftId: { type: String },
  appleId: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
})

userSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) return
  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', userSchema)
export default User
