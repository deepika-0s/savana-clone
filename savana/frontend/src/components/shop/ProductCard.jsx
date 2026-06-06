import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleWishlist } from '../../store/slices/wishlistSlice'
import { addToCart, openCart } from '../../store/slices/cartSlice'
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiOutlineEye } from 'react-icons/hi'

// Curated Unsplash fashion images by index
const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=600&q=80',
  'https://images.unsplash.com/photo-1556306535-38febf6782f7?w=600&q=80',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80',
  'https://images.unsplash.com/photo-1529391409740-59f2cea08bc6?w=600&q=80',
  'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  'https://images.unsplash.com/photo-1587855049254-351f4e55fe2a?w=600&q=80',
  'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80',
  'https://images.unsplash.com/photo-1548536695-183e2f51f8ea?w=600&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
  'https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=600&q=80',
  'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80',
]

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false)
  const [adding, setAdding] = useState(false)
  const dispatch = useDispatch()
  const { items: wishlist } = useSelector(s => s.wishlist)
  const { user } = useSelector(s => s.auth)

  const isWishlisted = wishlist.includes(product._id)
  const imageUrl = product.images?.[0] || FASHION_IMAGES[index % FASHION_IMAGES.length]
  const hoverImage = product.images?.[1] || FASHION_IMAGES[(index + 1) % FASHION_IMAGES.length]

  // Variable heights for masonry effect
  const heights = ['h-64', 'h-72', 'h-80', 'h-96', 'h-[340px]', 'h-[420px]']
  const cardHeight = heights[index % heights.length]

  const handleWishlist = (e) => {
    e.preventDefault()
    if (!user) return
    dispatch(toggleWishlist(product._id))
  }

  const handleQuickAdd = async (e) => {
    e.preventDefault()
    if (!user) return
    setAdding(true)
    await dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      size: product.sizes?.[0] || 'M'
    }))
    dispatch(openCart())
    setAdding(false)
  }

  return (
    <div className="masonry-item group">
      <Link to={`/product/${product._id}`}>
        <div
          className={`relative overflow-hidden ${cardHeight} cursor-pointer`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Images */}
          <img
            src={imageUrl}
            alt={product.title}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
            }`}
            loading="lazy"
          />
          <img
            src={hoverImage}
            alt={product.title}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
            loading="lazy"
          />

          {/* Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`} />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="bg-muted-purple text-off-white text-[10px] font-mono px-2 py-1 tracking-wider">
                SALE
              </span>
            )}
            {product.featured && (
              <span className="bg-off-white text-black text-[10px] font-mono px-2 py-1 tracking-wider">
                NEW
              </span>
            )}
          </div>

          {/* Actions */}
          <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
            <button
              onClick={handleWishlist}
              className="w-9 h-9 bg-black/80 backdrop-blur-sm flex items-center justify-center hover:bg-muted-purple transition-colors duration-200"
            >
              {isWishlisted
                ? <HiHeart size={16} className="text-muted-purple" />
                : <HiOutlineHeart size={16} className="text-off-white" />
              }
            </button>
            <Link
              to={`/product/${product._id}`}
              className="w-9 h-9 bg-black/80 backdrop-blur-sm flex items-center justify-center hover:bg-muted-purple transition-colors duration-200"
              onClick={e => e.stopPropagation()}
            >
              <HiOutlineEye size={16} className="text-off-white" />
            </Link>
          </div>

          {/* Quick Add */}
          <button
            onClick={handleQuickAdd}
            disabled={adding}
            className={`absolute bottom-0 left-0 right-0 bg-off-white text-black text-xs font-sans font-semibold tracking-widest uppercase py-3 transition-all duration-300 hover:bg-muted-purple hover:text-off-white flex items-center justify-center gap-2 ${
              hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            <HiOutlineShoppingBag size={14} />
            {adding ? 'Adding...' : 'Quick Add'}
          </button>
        </div>

        {/* Info */}
        <div className="pt-3 pb-1">
          <h3 className="font-sans font-semibold text-sm text-off-white group-hover:text-muted-purple transition-colors duration-200 truncate">
            {product.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-sm text-off-white">
              ₹{product.price?.toLocaleString()}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-mono text-xs text-warm-gray line-through">
                ₹{product.originalPrice?.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
