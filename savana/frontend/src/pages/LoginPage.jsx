import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../store/slices/authSlice'
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading } = useSelector(s => s.auth)

  const from = location.state?.from?.pathname || '/'

  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, navigate, from])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(login(form))
  }

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-20 max-w-lg mx-auto w-full">
        <div className="fade-in-up">
          <Link to="/" className="font-sans font-black text-2xl tracking-[-0.05em] mb-16 block">
            SAVANA
          </Link>

          <div className="mb-10">
            <h1 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em] mb-3">
              Welcome back
            </h1>
            <p className="text-warm-gray font-body">
              Sign in to continue your streetwear journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="input-field pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-warm-gray hover:text-off-white"
                >
                  {showPass ? <HiOutlineEyeOff size={18} /> : <HiOutlineEye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 text-base mt-2 flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-warm-gray text-sm font-body mt-8">
            New to Savana?{' '}
            <Link to="/signup" className="text-muted-purple hover:text-off-white transition-colors font-semibold">
              Create account
            </Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-8 p-4 border border-dark-border bg-dark-surface">
            <p className="text-xs font-mono text-warm-gray mb-2 tracking-wider">DEMO CREDENTIALS</p>
            <button
              onClick={() => setForm({ email: 'admin@savana.com', password: 'admin123' })}
              className="text-xs text-muted-purple hover:text-off-white transition-colors font-body"
            >
              Admin: admin@savana.com / admin123
            </button>
            <br />
            <button
              onClick={() => setForm({ email: 'user@savana.com', password: 'user123' })}
              className="text-xs text-dusty-blue hover:text-off-white transition-colors font-body mt-1"
            >
              User: user@savana.com / user123
            </button>
          </div>
        </div>
      </div>

      {/* Right - Image */}
      <div className="hidden lg:block flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027614a2?w=800&q=85"
          alt="Savana Login"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent" />
        <div className="absolute bottom-12 left-10 right-10">
          <blockquote className="font-sans font-black text-3xl text-off-white leading-tight">
            "Fashion is about comfort and feeling good."
          </blockquote>
        </div>
      </div>
    </div>
  )
}
