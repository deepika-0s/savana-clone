import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../store/slices/cartSlice'
import { HiChevronRight, HiLockClosed } from 'react-icons/hi'
import api from '../utils/api'
import toast from 'react-hot-toast'

const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=200&q=80',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&q=80',
  'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=200&q=80',
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { items } = useSelector(s => s.cart)
  const { user } = useSelector(s => s.auth)

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'IN',
    phone: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('cod')

  const subtotal = items.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0)
  const shipping = subtotal >= 999 ? 0 : 99
  const total = subtotal + shipping

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handlePlaceOrder = async () => {
    setLoading(true)
    try {
      const orderItems = items.map(item => ({
        product: item.product._id,
        title: item.product.title,
        image: item.product.images?.[0] || '',
        price: item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color || '',
      }))

      const { data } = await api.post('/orders', {
        items: orderItems,
        shippingAddress: form,
        paymentMethod,
        subtotal,
        shippingCost: shipping,
        discount: 0,
        total,
      })

      dispatch(clearCart())
      navigate(`/order-success/${data.order._id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = form.fullName && form.address && form.city && form.state && form.zipCode && form.phone

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em] mb-2">CHECKOUT</h1>
          <div className="flex items-center gap-2 text-xs font-mono text-warm-gray">
            <span className={step >= 1 ? 'text-off-white' : ''}>Shipping</span>
            <HiChevronRight size={12} />
            <span className={step >= 2 ? 'text-off-white' : ''}>Payment</span>
            <HiChevronRight size={12} />
            <span className={step >= 3 ? 'text-off-white' : ''}>Review</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left - Form */}
          <div className="lg:col-span-3 space-y-8">

            {/* Step 1: Shipping */}
            <div className={`border border-dark-border ${step >= 1 ? '' : 'opacity-50 pointer-events-none'}`}>
              <div
                className="flex items-center justify-between px-6 py-4 border-b border-dark-border cursor-pointer"
                onClick={() => setStep(1)}
              >
                <h2 className="font-sans font-bold text-sm tracking-widest uppercase">
                  01 — Shipping Address
                </h2>
                {step > 1 && <span className="text-muted-purple text-xs font-mono">Edit</span>}
              </div>

              {step === 1 && (
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Full Name</label>
                      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Your full name" className="input-field" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Street Address</label>
                      <input name="address" value={form.address} onChange={handleChange} placeholder="123 Street, Apartment #" className="input-field" />
                    </div>
                    <div>
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">City</label>
                      <input name="city" value={form.city} onChange={handleChange} placeholder="Mumbai" className="input-field" />
                    </div>
                    <div>
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">State</label>
                      <input name="state" value={form.state} onChange={handleChange} placeholder="Maharashtra" className="input-field" />
                    </div>
                    <div>
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Pincode</label>
                      <input name="zipCode" value={form.zipCode} onChange={handleChange} placeholder="400001" className="input-field" />
                    </div>
                    <div>
                      <label className="block font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Phone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="input-field" />
                    </div>
                  </div>
                  <button
                    onClick={() => isFormValid && setStep(2)}
                    disabled={!isFormValid}
                    className="btn-primary w-full py-3 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to Payment →
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Payment */}
            <div className={`border border-dark-border ${step >= 2 ? '' : 'opacity-40 pointer-events-none'}`}>
              <div
                className="flex items-center justify-between px-6 py-4 border-b border-dark-border cursor-pointer"
                onClick={() => step > 2 && setStep(2)}
              >
                <h2 className="font-sans font-bold text-sm tracking-widest uppercase">
                  02 — Payment Method
                </h2>
                {step > 2 && <span className="text-muted-purple text-xs font-mono">Edit</span>}
              </div>

              {step === 2 && (
                <div className="p-6 space-y-3">
                  {[
                    { value: 'cod', label: 'Cash on Delivery', sub: 'Pay when your order arrives' },
                    { value: 'upi', label: 'UPI Payment', sub: 'Google Pay, PhonePe, Paytm' },
                    { value: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
                  ].map(opt => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-4 p-4 border cursor-pointer transition-all duration-200 ${
                        paymentMethod === opt.value
                          ? 'border-muted-purple bg-muted-purple/5'
                          : 'border-dark-border hover:border-warm-gray'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={() => setPaymentMethod(opt.value)}
                        className="accent-muted-purple"
                      />
                      <div>
                        <p className="font-sans font-semibold text-sm">{opt.label}</p>
                        <p className="text-warm-gray text-xs font-body mt-0.5">{opt.sub}</p>
                      </div>
                    </label>
                  ))}

                  {paymentMethod === 'card' && (
                    <div className="mt-4 space-y-3 p-4 bg-dark-surface border border-dark-border">
                      <input placeholder="Card Number" className="input-field text-sm" />
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="MM / YY" className="input-field text-sm" />
                        <input placeholder="CVV" className="input-field text-sm" />
                      </div>
                      <input placeholder="Name on Card" className="input-field text-sm" />
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="mt-4 p-4 bg-dark-surface border border-dark-border">
                      <input placeholder="Enter UPI ID (e.g. name@upi)" className="input-field text-sm" />
                    </div>
                  )}

                  <button onClick={() => setStep(3)} className="btn-primary w-full py-3 mt-2">
                    Review Order →
                  </button>
                </div>
              )}
            </div>

            {/* Step 3: Review */}
            <div className={`border border-dark-border ${step >= 3 ? '' : 'opacity-40 pointer-events-none'}`}>
              <div className="px-6 py-4 border-b border-dark-border">
                <h2 className="font-sans font-bold text-sm tracking-widest uppercase">
                  03 — Review & Place Order
                </h2>
              </div>

              {step === 3 && (
                <div className="p-6 space-y-6">
                  {/* Summary */}
                  <div className="space-y-2 text-sm font-body">
                    <div className="flex justify-between text-warm-gray">
                      <span>Shipping to</span>
                      <span className="text-off-white text-right max-w-[200px]">{form.fullName}, {form.city}, {form.state}</span>
                    </div>
                    <div className="flex justify-between text-warm-gray">
                      <span>Payment</span>
                      <span className="text-off-white capitalize">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod.toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-muted-purple/10 border border-muted-purple/20">
                    <HiLockClosed size={16} className="text-muted-purple flex-shrink-0" />
                    <p className="text-xs font-body text-warm-gray">Your payment info is secure and encrypted</p>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>Place Order — ₹{total.toLocaleString()}</>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-2">
            <div className="border border-dark-border sticky top-24">
              <div className="px-6 py-4 border-b border-dark-border">
                <h2 className="font-sans font-bold text-sm tracking-widest uppercase">Order Summary</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                  {items.map((item, idx) => {
                    const product = item.product
                    if (!product) return null
                    return (
                      <div key={item._id} className="flex gap-3">
                        <div className="relative flex-shrink-0">
                          <img
                            src={product.images?.[0] || FASHION_IMAGES[idx % 3]}
                            alt={product.title}
                            className="w-16 h-20 object-cover"
                          />
                          <span className="absolute -top-2 -right-2 bg-muted-purple text-off-white text-[10px] font-mono w-5 h-5 flex items-center justify-center rounded-full">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-sans font-semibold text-sm truncate">{product.title}</p>
                          <p className="text-warm-gray text-xs font-mono mt-0.5">Size: {item.size}</p>
                          <p className="font-mono text-sm mt-1">₹{(product.price * item.quantity).toLocaleString()}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="space-y-3 border-t border-dark-border pt-4">
                  <div className="flex justify-between text-sm font-body text-warm-gray">
                    <span>Subtotal</span>
                    <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-body text-warm-gray">
                    <span>Shipping</span>
                    <span className="font-mono">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between font-sans font-black text-lg border-t border-dark-border pt-3">
                    <span>Total</span>
                    <span className="font-mono">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
