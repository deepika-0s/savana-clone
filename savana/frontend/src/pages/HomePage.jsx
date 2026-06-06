import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiArrowRight, HiArrowDown } from 'react-icons/hi'
import api from '../utils/api'
import ProductCard from '../components/shop/ProductCard'
import { ProductCardSkeleton } from '../components/common/Skeleton'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1529139574466-a303027614a2?w=1400&q=85',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=85',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&q=85',
]

const CATEGORIES = [
  { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556306535-38febf6782f7?w=600&q=80', slug: 'hoodies' },
  { name: 'Tees', image: 'https://images.unsplash.com/photo-1529391409740-59f2cea08bc6?w=600&q=80', slug: 'tees' },
  { name: 'Oversized', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80', slug: 'oversized' },
  { name: 'Bottoms', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', slug: 'bottoms' },
]

export default function HomePage() {
  const [currentHero, setCurrentHero] = useState(0)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const featuredRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero(prev => (prev + 1) % HERO_IMAGES.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, newRes] = await Promise.all([
          api.get('/products?featured=true&limit=8'),
          api.get('/products?sort=newest&limit=8')
        ])
        setFeaturedProducts(featuredRes.data.products || [])
        setNewArrivals(newRes.data.products || [])
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const scrollToFeatured = () => {
    featuredRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-black">
      {/* HERO */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1500 ${i === currentHero ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={img} alt="Savana Hero" className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 max-w-7xl mx-auto left-0 right-0">
          <div className="fade-in-up">
            <p className="font-mono text-xs tracking-[0.4em] text-warm-gray uppercase mb-4 stagger-1">
              New Collection — SS 2024
            </p>
            <h1 className="font-sans font-black text-6xl md:text-8xl lg:text-[120px] leading-[0.9] tracking-[-0.04em] text-off-white mb-6 stagger-2">
              WEAR<br />
              <span className="text-muted-purple">YOUR</span><br />
              TRUTH
            </h1>
            <p className="font-body text-warm-gray text-base md:text-lg max-w-md mb-8 stagger-3">
              Premium unisex streetwear. No rules. All vibe. Crafted for those who refuse to blend in.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 stagger-4">
              <button onClick={() => navigate('/shop')} className="btn-primary">
                Shop Collection
              </button>
              <button onClick={scrollToFeatured} className="btn-outline">
                Explore Drops
              </button>
            </div>
          </div>

          {/* Scroll indicator */}
          <button
            onClick={scrollToFeatured}
            className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-warm-gray hover:text-off-white transition-colors animate-pulse-soft"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase rotate-90 mb-4">Scroll</span>
            <HiArrowDown size={20} />
          </button>
        </div>

        {/* Hero dots */}
        <div className="absolute bottom-8 left-6 md:left-16 flex gap-2">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentHero(i)}
              className={`transition-all duration-300 ${i === currentHero ? 'w-8 h-0.5 bg-off-white' : 'w-2 h-0.5 bg-warm-gray'}`}
            />
          ))}
        </div>
      </section>

      {/* TICKER */}
      <div className="bg-muted-purple py-3 overflow-hidden">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-mono text-xs tracking-widest uppercase text-off-white mx-8">
              Free shipping over ₹999 • New drops every week • Unisex fits • Premium streetwear •
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Browse by</p>
            <h2 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em]">CATEGORY</h2>
          </div>
          <Link to="/shop" className="flex items-center gap-2 text-warm-gray hover:text-off-white transition-colors group text-sm font-body">
            View all <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="relative overflow-hidden group cursor-pointer"
            >
              <div className="aspect-[3/4]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 md:p-6">
                  <h3 className="font-sans font-black text-xl md:text-2xl tracking-wide text-off-white">
                    {cat.name}
                  </h3>
                  <span className="font-mono text-xs text-warm-gray tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section ref={featuredRef} className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Handpicked</p>
            <h2 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em]">FEATURED</h2>
          </div>
          <Link to="/shop?featured=true" className="flex items-center gap-2 text-warm-gray hover:text-off-white transition-colors group text-sm font-body">
            See all <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="masonry-grid">
          {loading
            ? [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
            : featuredProducts.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))
          }
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden my-10">
        <img
          src="https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=1400&q=85"
          alt="Editorial"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="font-mono text-xs tracking-[0.4em] text-muted-purple uppercase mb-4">Limited Edition</p>
          <h2 className="font-sans font-black text-5xl md:text-7xl tracking-[-0.04em] text-off-white mb-6">
            THE DROP<br />IS HERE
          </h2>
          <p className="text-warm-gray font-body max-w-md mb-8">
            Exclusive pieces, crafted in limited quantities. Once they're gone, they're gone.
          </p>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Shop the Drop
          </button>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">Just dropped</p>
            <h2 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.03em]">NEW IN</h2>
          </div>
          <Link to="/shop?sort=newest" className="flex items-center gap-2 text-warm-gray hover:text-off-white transition-colors group text-sm font-body">
            View all <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="masonry-grid">
          {loading
            ? [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
            : newArrivals.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i + 4} />
              ))
          }
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="border-t border-dark-border py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono text-xs tracking-widest text-warm-gray uppercase mb-6">Our ethos</p>
          <h2 className="font-sans font-black text-4xl md:text-6xl lg:text-7xl tracking-[-0.04em] leading-tight mb-8">
            "STYLE ISN'T<br />
            WHAT YOU WEAR.<br />
            <span className="text-muted-purple">IT'S HOW YOU LIVE."</span>
          </h2>
          <p className="text-warm-gray font-body text-lg max-w-2xl mx-auto leading-relaxed">
            Savana is built for those who exist at the intersection of comfort and expression.
            Every piece is designed with intention — for real bodies, real streets, real moments.
          </p>
        </div>
      </section>
    </div>
  )
}
