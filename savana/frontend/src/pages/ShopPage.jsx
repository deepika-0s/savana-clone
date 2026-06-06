import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HiAdjustments, HiX, HiChevronDown } from 'react-icons/hi'
import api from '../utils/api'
import ProductCard from '../components/shop/ProductCard'
import { ProductCardSkeleton } from '../components/common/Skeleton'

const CATEGORIES = ['all', 'hoodies', 'tees', 'oversized', 'bottoms', 'outerwear', 'accessories']
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'newest'
  const search = searchParams.get('search') || ''
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [activeSort, setActiveSort] = useState(sort)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (category !== 'all') params.set('category', category)
      if (sort) params.set('sort', sort)
      if (search) params.set('search', search)
      if (minPrice) params.set('minPrice', minPrice)
      if (maxPrice) params.set('maxPrice', maxPrice)
      params.set('limit', '50')

      const { data } = await api.get(`/products?${params}`)
      setProducts(data.products || [])
      setTotal(data.total || 0)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [category, sort, search, minPrice, maxPrice])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const setCategory = (cat) => {
    const newParams = new URLSearchParams(searchParams)
    if (cat === 'all') newParams.delete('category')
    else newParams.set('category', cat)
    setSearchParams(newParams)
  }

  const setSort = (s) => {
    setActiveSort(s)
    const newParams = new URLSearchParams(searchParams)
    newParams.set('sort', s)
    setSearchParams(newParams)
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Page header */}
      <div className="border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <p className="font-mono text-xs tracking-widest text-warm-gray uppercase mb-2">
            {search ? `Results for "${search}"` : 'All Products'}
          </p>
          <h1 className="font-sans font-black text-5xl md:text-7xl tracking-[-0.04em]">
            {category === 'all' ? 'SHOP' : category.toUpperCase()}
          </h1>
        </div>
      </div>

      {/* Categories + Sort bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-black/95 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-4 gap-4">
            {/* Category tabs (desktop) */}
            <div className="hidden md:flex items-center gap-1 overflow-x-auto">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-mono tracking-widest uppercase whitespace-nowrap transition-all duration-200 ${
                    category === cat
                      ? 'bg-off-white text-black'
                      : 'text-warm-gray hover:text-off-white hover:bg-dark-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Mobile filter btn */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="md:hidden flex items-center gap-2 text-sm font-body text-warm-gray hover:text-off-white"
            >
              <HiAdjustments /> Filter & Sort
            </button>

            <div className="flex items-center gap-4 ml-auto">
              <span className="text-warm-gray text-xs font-mono hidden md:block">
                {total} items
              </span>
              {/* Sort dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-xs font-mono text-warm-gray hover:text-off-white uppercase tracking-wider">
                  {SORT_OPTIONS.find(o => o.value === activeSort)?.label || 'Sort'}
                  <HiChevronDown size={14} />
                </button>
                <div className="absolute right-0 top-8 w-44 bg-dark-surface border border-dark-border opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setSort(opt.value)}
                      className={`block w-full text-left px-4 py-2.5 text-xs font-mono tracking-wider transition-colors hover:bg-dark-card ${
                        activeSort === opt.value ? 'text-muted-purple' : 'text-warm-gray'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile filters panel */}
          {filtersOpen && (
            <div className="md:hidden pb-4 space-y-4 border-t border-dark-border pt-4">
              <div>
                <p className="text-xs font-mono text-warm-gray uppercase tracking-widest mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setCategory(cat); setFiltersOpen(false) }}
                      className={`px-3 py-1.5 text-xs font-mono tracking-wider uppercase ${
                        category === cat ? 'bg-off-white text-black' : 'border border-dark-border text-warm-gray'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-mono text-warm-gray uppercase tracking-widest mb-3">Price Range</p>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    placeholder="Min ₹"
                    value={minPrice}
                    onChange={e => setMinPrice(e.target.value)}
                    className="input-field text-xs w-28"
                  />
                  <span className="text-warm-gray">—</span>
                  <input
                    type="number"
                    placeholder="Max ₹"
                    value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                    className="input-field text-xs w-28"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Desktop price filter */}
        <div className="hidden md:flex items-center gap-4 mb-8">
          <span className="text-xs font-mono text-warm-gray uppercase tracking-widest">Price:</span>
          <input
            type="number"
            placeholder="Min ₹"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
            className="input-field text-xs w-24 py-2"
          />
          <span className="text-warm-gray text-xs">—</span>
          <input
            type="number"
            placeholder="Max ₹"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            className="input-field text-xs w-24 py-2"
          />
          {(minPrice || maxPrice) && (
            <button
              onClick={() => { setMinPrice(''); setMaxPrice('') }}
              className="text-warm-gray hover:text-off-white"
            >
              <HiX size={14} />
            </button>
          )}
        </div>

        {loading ? (
          <div className="masonry-grid">
            {[...Array(12)].map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-6xl mb-6 opacity-20">🔍</div>
            <h3 className="font-sans font-bold text-2xl text-warm-gray mb-2">Nothing found</h3>
            <p className="text-warm-gray text-sm font-body mb-6">
              Try adjusting your filters or search terms
            </p>
            <button onClick={() => { setSearchParams({}); setMinPrice(''); setMaxPrice('') }} className="btn-outline">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="masonry-grid">
              {products.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </div>
            <div className="text-center py-12">
              <p className="text-warm-gray font-mono text-xs tracking-widest">
                SHOWING {products.length} OF {total} PRODUCTS
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
