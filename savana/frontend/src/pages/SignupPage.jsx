import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { register } from '../store/slices/authSlice'
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, loading } = useSelector(s => s.auth)

  useEffect(() => {
    if (user) navigate('/', { replace: true })
  }, [user, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(register(form))
  }

  return (
    <div className="min-h-screen bg-black flex">
      {/* Right - Image */}
      <div className="hidden lg:block flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=85"
          alt="Savana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent" />
        <div className="absolute bottom-12 left-10 right-10">
          <blockquote className="font-sans font-black text-3xl text-off-white leading-tight">
            "Join the movement.<br/>Wear your identity."
          </blockquote>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-20 max-w-lg mx-auto w-full">
        <div className="fade-in-up">
          <Link to="/" className="font-sans font-black text-2xl tracking-[-0.05em] mb-16 block">
            SAVANA
          </Link>

          <div className="mb-10">
            <h1 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em] mb-3">
              Join Savana
            </h1>
            <p className="text-warm-gray font-body">
              Create your account and discover streetwear redefined.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Email</label>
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
              <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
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
                  Creating account...
                </span>
              ) : 'Create Account'}
            </button>

            <p className="text-xs text-warm-gray font-body text-center">
              By creating an account you agree to our{' '}
              <a href="#" className="text-muted-purple hover:underline">Terms</a>
              {' '}and{' '}
              <a href="#" className="text-muted-purple hover:underline">Privacy Policy</a>
            </p>
          </form>

          <p className="text-center text-warm-gray text-sm font-body mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-muted-purple hover:text-off-white transition-colors font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
