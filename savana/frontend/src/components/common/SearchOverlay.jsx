import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { closeSearch } from '../../store/slices/uiSlice'
import { HiX, HiOutlineSearch } from 'react-icons/hi'
import api from '../../utils/api'

export default function SearchOverlay() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { searchOpen } = useSelector(s => s.ui)
  const inputRef = useRef(null)

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setQuery('')
      setResults([])
    }
  }, [searchOpen])

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/products?search=${query}&limit=6`)
        setResults(data.products || [])
      } catch (e) { setResults([]) }
      setLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  if (!searchOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && dispatch(closeSearch())}
    >
      <div className="max-w-2xl mx-auto px-4 pt-24 md:pt-36">
        <div className="flex items-center gap-4 border-b-2 border-off-white pb-4 mb-8">
          <HiOutlineSearch size={24} className="text-warm-gray" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search streetwear..."
            className="flex-1 bg-transparent text-off-white text-2xl md:text-3xl font-sans placeholder-warm-gray/40 outline-none"
          />
          <button onClick={() => dispatch(closeSearch())} className="text-warm-gray hover:text-off-white">
            <HiX size={24} />
          </button>
        </div>

        {loading && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4 items-center">
                <div className="w-16 h-20 shimmer" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 shimmer w-3/4" />
                  <div className="h-3 shimmer w-1/4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-3">
            {results.map(product => (
              <button
                key={product._id}
                onClick={() => {
                  navigate(`/product/${product._id}`)
                  dispatch(closeSearch())
                }}
                className="w-full flex gap-4 items-center p-3 hover:bg-dark-surface transition-colors text-left group"
              >
                <img
                  src={product.images?.[0] || `https://picsum.photos/seed/${product._id}/80/100`}
                  alt={product.title}
                  className="w-14 h-18 object-cover"
                />
                <div className="flex-1">
                  <p className="font-sans font-semibold text-off-white group-hover:text-muted-purple transition-colors">
                    {product.title}
                  </p>
                  <p className="text-warm-gray text-sm font-mono">₹{product.price?.toLocaleString()}</p>
                </div>
                <span className="tag">{product.category}</span>
              </button>
            ))}
            <button
              onClick={() => { navigate(`/shop?search=${query}`); dispatch(closeSearch()) }}
              className="w-full text-center text-sm text-muted-purple py-4 hover:text-off-white transition-colors font-body"
            >
              See all results for "{query}" →
            </button>
          </div>
        )}

        {!loading && query && results.length === 0 && (
          <p className="text-warm-gray text-center font-body py-8">No results for "{query}"</p>
        )}

        {!query && (
          <div>
            <p className="text-xs font-mono tracking-widest text-warm-gray uppercase mb-4">Trending</p>
            <div className="flex flex-wrap gap-3">
              {['oversized', 'hoodies', 'black tee', 'streetwear', 'cargo'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="tag hover:border-muted-purple hover:text-muted-purple transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
