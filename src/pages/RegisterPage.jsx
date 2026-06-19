import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../contexts/AuthContext'
import { assets } from '../assets/assets'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirm) { toast.error('Passwords do not match'); return }
    if (password.length < 6) { toast.error('Password must be at least 6 characters'); return }
    setLoading(true)
    const result = await register(name, email, password)
    if (result.success) {
      toast.success('Account created! Welcome to Varlikent.')
      navigate('/')
    } else {
      toast.error(result.message)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative overflow-hidden" style={{ backgroundColor: '#202a36' }}>
        <img src={assets.header_img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative z-10 flex flex-col h-full items-center justify-center p-12 text-center text-white">
          <span style={{ fontFamily: 'Cinzel, serif' }} className="text-3xl font-bold tracking-widest">
            VARLI<span style={{ color: '#4b6741' }}> KENT</span>
          </span>
          <h2 style={{ fontFamily: 'Cinzel, serif' }} className="mt-8 text-4xl font-semibold">Join Varlikent</h2>
          <p className="mt-4 text-slate-400 max-w-sm">Create an account to save favourites, get property alerts and connect with our agents.</p>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm">
          <Link to="/" className="lg:hidden block mb-8 text-center">
            <span style={{ fontFamily: 'Cinzel, serif' }} className="text-2xl font-bold text-[#202a36]">VARLI<span style={{ color: '#4b6741' }}> KENT</span></span>
          </Link>
          <h1 style={{ fontFamily: 'Cinzel, serif' }} className="text-2xl font-semibold text-[#202a36]">Create Account</h1>
          <p className="mt-2 text-sm text-slate-500">Fill in your details to get started.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700" htmlFor="name">Full Name</label>
              <input id="name" type="text" value={name} onChange={e => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]" placeholder="Your full name" required />
            </div>
            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700" htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700" htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]" placeholder="Min. 6 characters" required />
            </div>
            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700" htmlFor="confirm">Confirm Password</label>
              <input id="confirm" type="password" value={confirm} onChange={e => setConfirm(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]" placeholder="Repeat password" required />
            </div>
            <button type="submit" disabled={loading}
              className="w-full rounded-full bg-[#202a36] py-3 text-sm font-semibold text-white transition hover:bg-[#4b6741] disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#4b6741] hover:underline">Sign in</Link>
          </p>
          <p className="mt-4 text-center">
            <Link to="/" className="text-xs text-slate-400 hover:text-slate-600">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
