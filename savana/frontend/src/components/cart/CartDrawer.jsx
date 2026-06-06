import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { closeCart, updateCartItem, removeFromCart } from '../../store/slices/cartSlice'
import { HiX, HiOutlineShoppingBag, HiMinus, HiPlus, HiTrash } from 'react-icons/hi'

const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=200&q=80',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&q=80',
  'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=200&q=80',
]

export default function CartDrawer() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, isOpen } = useSelector(s => s.cart)
  const { user } = useSelector(s => s.auth)

  const subtotal = items.reduce((acc, item) => {
    const price = item.product?.price || 0
    return acc + price * item.quantity
  }, 0)

  const shippingFree = subtotal >= 999
  const shipping = shippingFree ? 0 : 99

  const handleCheckout = () => {
    dispatch(closeCart())
    navigate('/checkout')
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          onClick={() => dispatch(closeCart())}
        />
      )}

      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full sm:w-[420px] bg-dark-surface border-l border-dark-border z-50 flex flex-col transition-transform duration-400 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <HiOutlineShoppingBag size={20} />
            <h2 className="font-sans font-bold text-lg tracking-wide">YOUR BAG</h2>
            <span className="font-mono text-xs text-muted-purple bg-muted-purple/10 px-2 py-0.5">
              {items.length}
            </span>
          </div>
          <button
            onClick={() => dispatch(closeCart())}
            className="text-warm-gray hover:text-off-white transition-colors"
          >
            <HiX size={22} />
          </button>
        </div>

        {/* Free shipping bar */}
        {!shippingFree && (
          <div className="px-6 py-3 bg-dark-card border-b border-dark-border">
            <div className="flex justify-between text-xs font-body mb-1">
              <span className="text-warm-gray">Add ₹{(999 - subtotal).toLocaleString()} for free shipping</span>
              <span className="text-muted-purple font-semibold">{Math.min(100, Math.round(subtotal / 9.99))}%</span>
            </div>
            <div className="h-1 bg-dark-border">
              <div
                className="h-full bg-muted-purple transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {shippingFree && (
          <div className="px-6 py-3 bg-muted-purple/10 border-b border-muted-purple/20">
            <p className="text-muted-purple text-xs font-body text-center">✓ You've unlocked free shipping!</p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="text-6xl opacity-20">🛍️</div>
              <h3 className="font-sans font-bold text-xl text-warm-gray">Your bag is empty</h3>
              <p className="text-warm-gray text-sm font-body">Add some fire pieces to your cart</p>
              <button
                onClick={() => { dispatch(closeCart()); navigate('/shop') }}
                className="btn-primary mt-2"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item, idx) => {
                const product = item.product
                if (!product) return null
                const imgSrc = product.images?.[0] || FASHION_IMAGES[idx % FASHION_IMAGES.length]

                return (
                  <div key={item._id} className="flex gap-4 pb-5 border-b border-dark-border last:border-0">
                    <Link to={`/product/${product._id}`} onClick={() => dispatch(closeCart())}>
                      <img
                        src={imgSrc}
                        alt={product.title}
                        className="w-20 h-26 object-cover flex-shrink-0 hover:opacity-80 transition-opacity"
                        style={{ height: '104px' }}
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans font-semibold text-sm text-off-white truncate">{product.title}</h4>
                      <p className="text-warm-gray text-xs font-mono mt-0.5">Size: {item.size}</p>
                      <p className="font-mono text-sm mt-2">₹{product.price?.toLocaleString()}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-dark-border">
                          <button
                            onClick={() => dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity - 1 }))}
                            className="px-3 py-1.5 text-warm-gray hover:text-off-white hover:bg-dark-card transition-colors"
                          >
                            <HiMinus size={12} />
                          </button>
                          <span className="px-3 text-xs font-mono">{item.quantity}</span>
                          <button
                            onClick={() => dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity + 1 }))}
                            className="px-3 py-1.5 text-warm-gray hover:text-off-white hover:bg-dark-card transition-colors"
                          >
                            <HiPlus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() => dispatch(removeFromCart(item._id))}
                          className="text-warm-gray hover:text-red-400 transition-colors"
                        >
                          <HiTrash size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-dark-border space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body text-warm-gray">
                <span>Subtotal</span>
                <span className="font-mono">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-body text-warm-gray">
                <span>Shipping</span>
                <span className="font-mono">{shippingFree ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between font-sans font-bold text-base border-t border-dark-border pt-2 mt-2">
                <span>Total</span>
                <span className="font-mono">₹{(subtotal + shipping).toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={user ? handleCheckout : () => { dispatch(closeCart()); navigate('/login') }}
              className="btn-primary w-full text-center"
            >
              {user ? 'Checkout' : 'Login to Checkout'}
            </button>
            <button
              onClick={() => dispatch(closeCart())}
              className="btn-ghost w-full text-center text-xs"
            >
              Continue Shopping →
            </button>
          </div>
        )}
      </div>
    </>
  )
}
