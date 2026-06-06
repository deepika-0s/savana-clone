import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { toggleCart } from '../../store/slices/cartSlice'
import { toggleSearch } from '../../store/slices/uiSlice'
import { HiOutlineShoppingBag, HiOutlineSearch, HiOutlineUser, HiOutlineMenu, HiX, HiOutlineHeart } from 'react-icons/hi'
import SearchOverlay from '../common/SearchOverlay'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useSelector(s => s.auth)
  const { items } = useSelector(s => s.cart)
  const { searchOpen } = useSelector(s => s.ui)

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const navLinks = [
    { label: 'Shop', to: '/shop' },
    { label: 'Hoodies', to: '/shop?category=hoodies' },
    { label: 'Tees', to: '/shop?category=tees' },
    { label: 'Oversized', to: '/shop?category=oversized' },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? 'bg-black/95 backdrop-blur-md border-b border-dark-border'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <span className="font-sans font-black text-2xl md:text-3xl tracking-[-0.05em] text-off-white">
                SAVANA
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="font-body text-sm tracking-widest uppercase text-warm-gray hover:text-off-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 md:gap-5">
              <button
                onClick={() => dispatch(toggleSearch())}
                className="text-warm-gray hover:text-off-white transition-colors duration-200"
                aria-label="Search"
              >
                <HiOutlineSearch size={22} />
              </button>

              {user ? (
                <div className="relative group hidden md:block">
                  <button className="text-warm-gray hover:text-off-white transition-colors duration-200">
                    <HiOutlineUser size={22} />
                  </button>
                  <div className="absolute right-0 top-8 w-44 bg-dark-surface border border-dark-border opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
                    <div className="px-4 py-3 border-b border-dark-border">
                      <p className="text-xs text-warm-gray">Signed in as</p>
                      <p className="text-sm font-sans font-semibold truncate">{user.name}</p>
                    </div>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-muted-purple hover:bg-dark-card transition-colors">
                        Admin Panel
                      </Link>
                    )}
                    <Link to="/orders" className="block px-4 py-2 text-sm text-warm-gray hover:bg-dark-card hover:text-off-white transition-colors">
                      My Orders
                    </Link>
                    <button
                      onClick={() => dispatch(logout())}
                      className="w-full text-left px-4 py-2 text-sm text-warm-gray hover:bg-dark-card hover:text-off-white transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:block text-warm-gray hover:text-off-white transition-colors duration-200"
                >
                  <HiOutlineUser size={22} />
                </Link>
              )}

              <button
                onClick={() => dispatch(toggleCart())}
                className="relative text-warm-gray hover:text-off-white transition-colors duration-200"
                aria-label="Cart"
              >
                <HiOutlineShoppingBag size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-muted-purple text-off-white text-[10px] font-mono w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden text-warm-gray hover:text-off-white transition-colors"
              >
                {mobileOpen ? <HiX size={24} /> : <HiOutlineMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-black border-t border-dark-border animate-slide-up">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="block font-sans font-semibold text-lg tracking-wider text-off-white hover:text-muted-purple transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-dark-border pt-4 space-y-3">
                {user ? (
                  <>
                    <p className="text-warm-gray text-sm">Hi, {user.name}</p>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="block text-muted-purple text-sm">Admin Panel</Link>
                    )}
                    <button onClick={() => dispatch(logout())} className="text-sm text-warm-gray">Logout</button>
                  </>
                ) : (
                  <div className="flex gap-4">
                    <Link to="/login" className="text-sm text-warm-gray hover:text-off-white">Login</Link>
                    <Link to="/signup" className="text-sm text-muted-purple">Sign Up</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <SearchOverlay />
    </>
  )
}
