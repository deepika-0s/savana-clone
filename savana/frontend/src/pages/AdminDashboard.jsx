import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import api from '../utils/api'
import toast from 'react-hot-toast'
import {
  HiOutlineViewGrid, HiOutlineShoppingBag, HiOutlineUsers,
  HiOutlineClipboardList, HiOutlinePlus, HiOutlinePencil,
  HiOutlineTrash, HiLogout, HiX, HiCheck
} from 'react-icons/hi'

// ─── Sidebar ───────────────────────────────────────────────────────────────
function AdminSidebar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { user } = useSelector(s => s.auth)

  const links = [
    { to: '/admin', icon: HiOutlineViewGrid, label: 'Dashboard' },
    { to: '/admin/products', icon: HiOutlineShoppingBag, label: 'Products' },
    { to: '/admin/orders', icon: HiOutlineClipboardList, label: 'Orders' },
  ]

  return (
    <aside className="w-60 min-h-screen bg-dark-surface border-r border-dark-border flex flex-col">
      <div className="p-6 border-b border-dark-border">
        <Link to="/" className="font-sans font-black text-xl tracking-[-0.05em]">SAVANA</Link>
        <p className="text-warm-gray text-xs font-mono mt-1">Admin Panel</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`flex items-center gap-3 px-4 py-3 text-sm font-body transition-all duration-200 ${
              pathname === to
                ? 'bg-muted-purple/10 text-muted-purple border-l-2 border-muted-purple'
                : 'text-warm-gray hover:text-off-white hover:bg-dark-card'
            }`}
          >
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-dark-border">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-8 h-8 bg-muted-purple flex items-center justify-center text-off-white font-sans font-bold text-sm">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-sans font-semibold truncate">{user?.name}</p>
            <p className="text-warm-gray text-[10px] font-mono">Admin</p>
          </div>
        </div>
        <button
          onClick={() => { dispatch(logout()); navigate('/') }}
          className="flex items-center gap-2 text-warm-gray hover:text-off-white text-sm font-body transition-colors px-2 py-1 w-full"
        >
          <HiLogout size={16} /> Logout
        </button>
      </div>
    </aside>
  )
}

// ─── Dashboard Overview ─────────────────────────────────────────────────────
function AdminOverview() {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, users: 0 })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          api.get('/products?limit=1'),
          api.get('/orders'),
        ])
        const orders = ordersRes.data.orders || []
        const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
        setStats({
          products: productsRes.data.total || 0,
          orders: orders.length,
          revenue,
          users: 0,
        })
        setRecentOrders(orders.slice(0, 5))
      } catch (e) {}
      setLoading(false)
    }
    fetchStats()
  }, [])

  const statCards = [
    { label: 'Total Products', value: stats.products, color: 'text-muted-purple' },
    { label: 'Total Orders', value: stats.orders, color: 'text-dusty-blue' },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, color: 'text-green-400' },
    { label: 'Active Users', value: stats.users || '—', color: 'text-warm-gray' },
  ]

  return (
    <div className="p-8">
      <h1 className="font-sans font-black text-3xl tracking-[-0.03em] mb-8">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statCards.map(s => (
          <div key={s.label} className="border border-dark-border bg-dark-surface p-6">
            <p className="text-warm-gray text-xs font-mono uppercase tracking-widest mb-2">{s.label}</p>
            <p className={`font-sans font-black text-3xl ${s.color}`}>{loading ? '...' : s.value}</p>
          </div>
        ))}
      </div>

      <div className="border border-dark-border">
        <div className="px-6 py-4 border-b border-dark-border">
          <h2 className="font-sans font-bold text-sm tracking-widest uppercase">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                {['Order #', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-mono text-warm-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order._id} className="border-b border-dark-border hover:bg-dark-surface transition-colors">
                  <td className="px-6 py-4 font-mono text-muted-purple text-xs">{order.orderNumber}</td>
                  <td className="px-6 py-4 font-body">{order.user?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 font-mono">₹{order.total?.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-mono px-2 py-1 ${
                      order.status === 'delivered' ? 'bg-green-400/10 text-green-400' :
                      order.status === 'shipped' ? 'bg-dusty-blue/10 text-dusty-blue' :
                      order.status === 'cancelled' ? 'bg-red-400/10 text-red-400' :
                      'bg-muted-purple/10 text-muted-purple'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-warm-gray text-xs font-mono">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {!loading && recentOrders.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-warm-gray font-body text-sm">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ─── Products Manager ────────────────────────────────────────────────────────
const EMPTY_PRODUCT = {
  title: '', description: '', price: '', originalPrice: '',
  category: 'tees', sizes: [], colors: [], stock: 0,
  images: [''], featured: false, tags: ''
}
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const CATEGORIES = ['hoodies', 'tees', 'oversized', 'bottoms', 'outerwear', 'accessories']

function ProductsManager() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const fetchProducts = async () => {
    setLoading(true)
    const { data } = await api.get('/products?limit=100')
    setProducts(data.products || [])
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  const openModal = (product = null) => {
    setEditing(product)
    setForm(product
      ? { ...product, tags: product.tags?.join(', ') || '', images: product.images?.length ? product.images : [''] }
      : EMPTY_PRODUCT
    )
    setModalOpen(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        stock: Number(form.stock),
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        images: form.images.filter(Boolean),
      }
      if (editing) {
        await api.put(`/products/${editing._id}`, payload)
        toast.success('Product updated!')
      } else {
        await api.post('/products', payload)
        toast.success('Product created!')
      }
      setModalOpen(false)
      fetchProducts()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Save failed')
    }
    setSaving(false)
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`)
      toast.success('Product deleted')
      setDeleteId(null)
      fetchProducts()
    } catch (e) {
      toast.error('Delete failed')
    }
  }

  const toggleSize = (size) => {
    setForm(f => ({
      ...f,
      sizes: f.sizes.includes(size) ? f.sizes.filter(s => s !== size) : [...f.sizes, size]
    }))
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-sans font-black text-3xl tracking-[-0.03em]">Products</h1>
        <button onClick={() => openModal()} className="btn-primary flex items-center gap-2">
          <HiOutlinePlus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="h-14 shimmer" />)}
        </div>
      ) : (
        <div className="border border-dark-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                {['Image', 'Title', 'Category', 'Price', 'Stock', 'Featured', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-mono text-warm-gray uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} className="border-b border-dark-border hover:bg-dark-surface transition-colors">
                  <td className="px-4 py-3">
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=60&q=60'}
                      alt={p.title}
                      className="w-10 h-12 object-cover"
                    />
                  </td>
                  <td className="px-4 py-3 font-body font-medium max-w-[160px] truncate">{p.title}</td>
                  <td className="px-4 py-3">
                    <span className="tag text-[10px] capitalize">{p.category}</span>
                  </td>
                  <td className="px-4 py-3 font-mono">₹{p.price?.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono text-warm-gray">{p.stock}</td>
                  <td className="px-4 py-3">
                    {p.featured
                      ? <HiCheck size={16} className="text-muted-purple" />
                      : <span className="text-warm-gray text-xs">—</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button onClick={() => openModal(p)} className="text-warm-gray hover:text-off-white transition-colors">
                        <HiOutlinePencil size={16} />
                      </button>
                      <button onClick={() => setDeleteId(p._id)} className="text-warm-gray hover:text-red-400 transition-colors">
                        <HiOutlineTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-warm-gray font-body">No products. Add one!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-dark-surface border border-dark-border p-8 max-w-sm w-full">
            <h3 className="font-sans font-bold text-xl mb-3">Delete product?</h3>
            <p className="text-warm-gray font-body text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-4">
              <button onClick={() => handleDelete(deleteId)} className="btn-primary bg-red-500 hover:bg-red-600 flex-1">Delete</button>
              <button onClick={() => setDeleteId(null)} className="btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-start justify-center z-50 overflow-y-auto py-8 px-4">
          <div className="bg-dark-surface border border-dark-border w-full max-w-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-dark-border sticky top-0 bg-dark-surface z-10">
              <h2 className="font-sans font-bold text-lg">{editing ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setModalOpen(false)} className="text-warm-gray hover:text-off-white">
                <HiX size={20} />
              </button>
            </div>
            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Title *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input-field" placeholder="Product title" />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Description *</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={4} className="input-field resize-none" placeholder="Product description..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Price (₹) *</label>
                  <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="input-field" placeholder="999" />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Original Price (₹)</label>
                  <input type="number" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} className="input-field" placeholder="1499" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Category *</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="input-field" placeholder="50" />
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-3 py-1.5 text-xs font-mono border transition-all ${
                        form.sizes.includes(size) ? 'bg-muted-purple text-off-white border-muted-purple' : 'border-dark-border text-warm-gray hover:border-warm-gray'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Image URLs</label>
                {form.images.map((img, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      value={img}
                      onChange={e => {
                        const imgs = [...form.images]
                        imgs[i] = e.target.value
                        setForm({...form, images: imgs})
                      }}
                      className="input-field text-sm flex-1"
                      placeholder="https://..."
                    />
                    {i > 0 && (
                      <button onClick={() => setForm({...form, images: form.images.filter((_, idx) => idx !== i)})} className="text-warm-gray hover:text-red-400 px-2">
                        <HiX size={14} />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setForm({...form, images: [...form.images, '']})}
                  className="text-xs text-muted-purple font-body hover:text-off-white transition-colors mt-1"
                >
                  + Add image URL
                </button>
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-warm-gray mb-2">Tags (comma separated)</label>
                <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className="input-field" placeholder="streetwear, summer, unisex" />
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="featured"
                  checked={form.featured}
                  onChange={e => setForm({...form, featured: e.target.checked})}
                  className="w-4 h-4 accent-muted-purple"
                />
                <label htmlFor="featured" className="font-body text-sm text-warm-gray cursor-pointer">Mark as Featured</label>
              </div>
              <div className="flex gap-4 pt-2 border-t border-dark-border">
                <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 disabled:opacity-50">
                  {saving ? <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Saving...</> : editing ? 'Update Product' : 'Create Product'}
                </button>
                <button onClick={() => setModalOpen(false)} className="btn-outline px-6">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Orders Manager ───────────────────────────────────────────────────────────
function OrdersManager() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders')
      .then(({ data }) => setOrders(data.orders || []))
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status })
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o))
      toast.success('Status updated')
    } catch (e) {
      toast.error('Update failed')
    }
  }

  const STATUS_OPTIONS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
  const statusColor = {
    pending: 'text-yellow-400', confirmed: 'text-blue-400', processing: 'text-orange-400',
    shipped: 'text-dusty-blue', delivered: 'text-green-400', cancelled: 'text-red-400'
  }

  return (
    <div className="p-8">
      <h1 className="font-sans font-black text-3xl tracking-[-0.03em] mb-8">Orders</h1>
      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 shimmer" />)}</div>
      ) : (
        <div className="border border-dark-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-mono text-warm-gray uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="border-b border-dark-border hover:bg-dark-surface transition-colors">
                  <td className="px-4 py-3 font-mono text-muted-purple text-xs">{order.orderNumber}</td>
                  <td className="px-4 py-3 font-body">{order.user?.name || 'Unknown'}</td>
                  <td className="px-4 py-3 font-mono text-warm-gray">{order.items?.length || 0}</td>
                  <td className="px-4 py-3 font-mono">₹{order.total?.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono text-xs uppercase text-warm-gray">{order.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={e => updateStatus(order._id, e.target.value)}
                      className={`bg-dark-card border border-dark-border text-xs font-mono px-2 py-1 outline-none cursor-pointer ${statusColor[order.status] || 'text-warm-gray'}`}
                    >
                      {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-warm-gray text-xs font-mono whitespace-nowrap">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-warm-gray font-body">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ─── Root Admin Dashboard ─────────────────────────────────────────────────────
export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-black">
      <AdminSidebar />
      <main className="flex-1 overflow-x-hidden">
        <Routes>
          <Route index element={<AdminOverview />} />
          <Route path="products" element={<ProductsManager />} />
          <Route path="orders" element={<OrdersManager />} />
        </Routes>
      </main>
    </div>
  )
}
