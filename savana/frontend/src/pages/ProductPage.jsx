import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, openCart } from '../store/slices/cartSlice'
import { toggleWishlist } from '../store/slices/wishlistSlice'
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiChevronRight, HiMinus, HiPlus } from 'react-icons/hi'
import { TbTruckDelivery, TbRefresh, TbShieldCheck } from 'react-icons/tb'
import api from '../utils/api'
import { ProductDetailSkeleton } from '../components/common/Skeleton'
import ProductCard from '../components/shop/ProductCard'

const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=800&q=85',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=85',
  'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=85',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85',
]

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const { items: wishlist } = useSelector(s => s.wishlist)

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  const isWishlisted = wishlist.includes(id)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/products/${id}`)
        setProduct(data.product)
        if (data.product.sizes?.length > 0) setSelectedSize(data.product.sizes[0])
        if (data.product.colors?.length > 0) setSelectedColor(data.product.colors[0].name)

        const relatedRes = await api.get(`/products?category=${data.product.category}&limit=4`)
        setRelated(relatedRes.data.products?.filter(p => p._id !== id) || [])
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
    window.scrollTo(0, 0)
  }, [id])

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return }
    if (!selectedSize) { alert('Please select a size'); return }
    setAdding(true)
    await dispatch(addToCart({ productId: id, quantity, size: selectedSize, color: selectedColor }))
    dispatch(openCart())
    setAdding(false)
  }

  if (loading) return <ProductDetailSkeleton />
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <h2 className="font-sans font-bold text-2xl mb-4">Product not found</h2>
        <button onClick={() => navigate('/shop')} className="btn-primary">Back to Shop</button>
      </div>
    </div>
  )

  const images = product.images?.length > 0
    ? product.images
    : FASHION_IMAGES

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2 text-xs font-mono text-warm-gray">
          <button onClick={() => navigate('/')} className="hover:text-off-white transition-colors">Home</button>
          <HiChevronRight size={12} />
          <button onClick={() => navigate('/shop')} className="hover:text-off-white transition-colors">Shop</button>
          <HiChevronRight size={12} />
          <button onClick={() => navigate(`/shop?category=${product.category}`)} className="hover:text-off-white transition-colors capitalize">
            {product.category}
          </button>
          <HiChevronRight size={12} />
          <span className="text-off-white truncate">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            <div className="relative overflow-hidden aspect-[3/4] bg-dark-surface">
              <img
                src={images[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {discount && (
                <span className="absolute top-4 left-4 bg-muted-purple text-off-white text-xs font-mono px-2 py-1 tracking-wider">
                  -{discount}%
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.slice(0, 4).map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === i ? 'border-off-white' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:pt-4 flex flex-col">
            <div className="mb-auto">
              {/* Tags */}
              <div className="flex items-center gap-2 mb-4">
                <span className="tag capitalize">{product.category}</span>
                {product.featured && <span className="tag text-muted-purple border-muted-purple/40">Featured</span>}
              </div>

              <h1 className="font-sans font-black text-3xl md:text-4xl lg:text-5xl tracking-[-0.02em] leading-tight mb-4">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-mono text-3xl text-off-white">₹{product.price?.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="font-mono text-lg text-warm-gray line-through">
                    ₹{product.originalPrice?.toLocaleString()}
                  </span>
                )}
                {discount && (
                  <span className="text-sm font-body text-muted-purple">{discount}% off</span>
                )}
              </div>

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className="mb-6">
                  <p className="font-mono text-xs tracking-widest uppercase text-warm-gray mb-3">
                    Color: <span className="text-off-white">{selectedColor}</span>
                  </p>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        title={color.name}
                        className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                          selectedColor === color.name ? 'border-off-white scale-110' : 'border-dark-border'
                        }`}
                        style={{ backgroundColor: color.hex || '#333' }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-mono text-xs tracking-widest uppercase text-warm-gray">
                      Size: <span className="text-off-white">{selectedSize}</span>
                    </p>
                    <button className="text-xs text-muted-purple font-body hover:underline">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[52px] py-2.5 px-4 text-sm font-mono border transition-all duration-200 ${
                          selectedSize === size
                            ? 'bg-off-white text-black border-off-white'
                            : 'border-dark-border text-warm-gray hover:border-warm-gray hover:text-off-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-dark-border">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-4 py-3 text-warm-gray hover:text-off-white hover:bg-dark-surface transition-colors"
                  >
                    <HiMinus size={14} />
                  </button>
                  <span className="px-6 font-mono text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-4 py-3 text-warm-gray hover:text-off-white hover:bg-dark-surface transition-colors"
                  >
                    <HiPlus size={14} />
                  </button>
                </div>
                <span className="text-xs font-mono text-warm-gray">
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3 mt-6">
              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <HiOutlineShoppingBag size={18} />
                {adding ? 'Adding to Bag...' : product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
              </button>
              <button
                onClick={() => dispatch(toggleWishlist(product._id))}
                className="btn-outline w-full flex items-center justify-center gap-3 py-4 text-base"
              >
                {isWishlisted ? <HiHeart size={18} className="text-muted-purple" /> : <HiOutlineHeart size={18} />}
                {isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-dark-border">
              {[
                { icon: TbTruckDelivery, label: 'Free Delivery', sub: 'Orders over ₹999' },
                { icon: TbRefresh, label: 'Easy Returns', sub: '7-day returns' },
                { icon: TbShieldCheck, label: 'Secure Pay', sub: '100% protected' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={24} className="text-muted-purple mx-auto mb-2" />
                  <p className="font-sans font-semibold text-xs text-off-white">{label}</p>
                  <p className="text-warm-gray text-[10px] font-body mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description tabs */}
        <div className="mt-16 border-t border-dark-border pt-12">
          <div className="flex gap-8 mb-8 border-b border-dark-border">
            {['description', 'sizing', 'care'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 font-mono text-xs tracking-widest uppercase transition-colors ${
                  activeTab === tab
                    ? 'text-off-white border-b-2 border-off-white'
                    : 'text-warm-gray hover:text-off-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="max-w-2xl">
            {activeTab === 'description' && (
              <p className="text-warm-gray font-body leading-relaxed">{product.description}</p>
            )}
            {activeTab === 'sizing' && (
              <div className="space-y-3 text-sm font-body text-warm-gray">
                <p>This piece fits true to size. For an oversized look, size up.</p>
                <div className="border border-dark-border">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-dark-border">
                        {['Size', 'Chest', 'Length', 'Shoulder'].map(h => (
                          <th key={h} className="px-4 py-2 text-left font-mono text-warm-gray">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[['S', '96cm', '68cm', '44cm'], ['M', '100cm', '70cm', '46cm'], ['L', '104cm', '72cm', '48cm'], ['XL', '108cm', '74cm', '50cm']].map(([size, ...rest]) => (
                        <tr key={size} className="border-b border-dark-border last:border-0">
                          <td className="px-4 py-2 font-mono font-bold">{size}</td>
                          {rest.map((v, i) => <td key={i} className="px-4 py-2 font-mono">{v}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeTab === 'care' && (
              <ul className="space-y-2 text-sm font-body text-warm-gray">
                {['Machine wash cold, gentle cycle', 'Do not bleach', 'Tumble dry low', 'Warm iron if needed', 'Do not dry clean'].map(tip => (
                  <li key={tip} className="flex items-center gap-3">
                    <span className="w-1 h-1 bg-muted-purple rounded-full flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-sans font-black text-3xl md:text-4xl tracking-[-0.03em] mb-8">YOU MAY ALSO LIKE</h2>
            <div className="masonry-grid">
              {related.slice(0, 4).map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
