import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { HiCheckCircle, HiArrowRight } from 'react-icons/hi'
import { TbTruckDelivery } from 'react-icons/tb'
import api from '../utils/api'

export default function OrderSuccessPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`)
        setOrder(data.order)
      } catch (e) {
        navigate('/')
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-8 h-8 border-2 border-muted-purple border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-20 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Success animation */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-muted-purple/10 border border-muted-purple/30 flex items-center justify-center animate-pulse-soft">
              <HiCheckCircle size={48} className="text-muted-purple" />
            </div>
          </div>
        </div>

        <p className="font-mono text-xs tracking-[0.4em] text-muted-purple uppercase mb-3">
          Order Confirmed
        </p>
        <h1 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em] mb-4">
          YOU'RE ALL SET! 🔥
        </h1>
        <p className="text-warm-gray font-body mb-8 leading-relaxed">
          Your order <span className="font-mono text-muted-purple">{order?.orderNumber}</span> has been placed.
          We'll send you a confirmation and tracking details soon.
        </p>

        {/* Order details card */}
        <div className="border border-dark-border mb-8 text-left">
          <div className="px-6 py-4 border-b border-dark-border bg-dark-surface">
            <div className="flex justify-between items-center">
              <span className="font-mono text-xs tracking-wider text-warm-gray uppercase">Order ID</span>
              <span className="font-mono text-sm text-muted-purple">{order?.orderNumber}</span>
            </div>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-warm-gray font-body">Total</span>
              <span className="font-mono">₹{order?.total?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-warm-gray font-body">Payment</span>
              <span className="font-mono capitalize">{order?.paymentMethod === 'cod' ? 'Cash on Delivery' : order?.paymentMethod?.toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-warm-gray font-body">Ship to</span>
              <span className="font-mono text-right max-w-[180px] truncate">
                {order?.shippingAddress?.city}, {order?.shippingAddress?.state}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-warm-gray font-body">Status</span>
              <span className="font-mono text-muted-purple capitalize">{order?.status}</span>
            </div>
          </div>

          {/* Ordered items */}
          {order?.items?.length > 0 && (
            <div className="border-t border-dark-border p-6 space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <img
                    src={item.image || `https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=80&q=70`}
                    alt={item.title}
                    className="w-12 h-14 object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-sans font-semibold text-xs truncate">{item.title}</p>
                    <p className="text-warm-gray text-xs font-mono">Qty: {item.quantity} · {item.size}</p>
                  </div>
                  <p className="font-mono text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delivery estimate */}
        <div className="flex items-center gap-4 p-4 border border-dark-border bg-dark-surface mb-8 text-left">
          <TbTruckDelivery size={28} className="text-muted-purple flex-shrink-0" />
          <div>
            <p className="font-sans font-semibold text-sm">Estimated Delivery</p>
            <p className="text-warm-gray text-xs font-body mt-0.5">5–7 business days</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn-outline flex items-center justify-center gap-2">
            Go Home <HiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  )
}
