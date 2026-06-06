import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { updateCartItem, removeFromCart } from '../store/slices/cartSlice'
import { HiMinus, HiPlus, HiTrash, HiArrowRight } from 'react-icons/hi'

const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=200&q=80',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&q=80',
  'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=200&q=80',
]

export default function CartPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items } = useSelector(s => s.cart)
  const { user } = useSelector(s => s.auth)

  const subtotal = items.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0)
  const shipping = subtotal >= 999 ? 0 : 99
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-32 flex flex-col items-center justify-center text-center px-4">
        <div className="text-7xl mb-6 opacity-20">🛍️</div>
        <h2 className="font-sans font-black text-4xl mb-3">Bag is empty</h2>
        <p className="text-warm-gray font-body mb-8">You haven't added anything yet. Let's fix that.</p>
        <Link to="/shop" className="btn-primary">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em] mb-10">YOUR BAG</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, idx) => {
              const product = item.product
              if (!product) return null
              return (
                <div key={item._id} className="flex gap-5 pb-6 border-b border-dark-border">
                  <Link to={`/product/${product._id}`} className="flex-shrink-0">
                    <img
                      src={product.images?.[0] || FASHION_IMAGES[idx % 3]}
                      alt={product.title}
                      className="w-24 md:w-32 object-cover hover:opacity-80 transition-opacity"
                      style={{ height: '120px' }}
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h3 className="font-sans font-bold text-base md:text-lg">{product.title}</h3>
                        <p className="text-warm-gray text-sm font-mono mt-1">Size: {item.size}</p>
                        {item.color && <p className="text-warm-gray text-xs font-mono">Color: {item.color}</p>}
                      </div>
                      <p className="font-mono text-base flex-shrink-0">₹{(product.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-dark-border">
                        <button
                          onClick={() => dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity - 1 }))}
                          className="px-3 py-2 text-warm-gray hover:text-off-white hover:bg-dark-surface transition-colors"
                        >
                          <HiMinus size={12} />
                        </button>
                        <span className="px-4 text-sm font-mono">{item.quantity}</span>
                        <button
                          onClick={() => dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity + 1 }))}
                          className="px-3 py-2 text-warm-gray hover:text-off-white hover:bg-dark-surface transition-colors"
                        >
                          <HiPlus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => dispatch(removeFromCart(item._id))}
                        className="text-warm-gray hover:text-red-400 transition-colors flex items-center gap-1 text-xs font-body"
                      >
                        <HiTrash size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="border border-dark-border sticky top-24">
              <div className="px-6 py-4 border-b border-dark-border">
                <h2 className="font-sans font-bold text-sm tracking-widest uppercase">Order Summary</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm font-body text-warm-gray">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-body text-warm-gray">
                  <span>Shipping</span>
                  <span className="font-mono">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-purple font-body">
                    Add ₹{(999 - subtotal).toLocaleString()} more for free shipping
                  </p>
                )}
                <div className="flex justify-between font-sans font-black text-xl border-t border-dark-border pt-4">
                  <span>Total</span>
                  <span className="font-mono">₹{total.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => navigate(user ? '/checkout' : '/login')}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 mt-2"
                >
                  {user ? 'Checkout' : 'Login to Checkout'} <HiArrowRight />
                </button>
                <Link to="/shop" className="btn-ghost w-full text-center text-xs block mt-2">
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
