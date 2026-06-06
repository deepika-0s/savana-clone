export function ProductCardSkeleton() {
  return (
    <div className="masonry-item">
      <div className="shimmer w-full" style={{ height: `${Math.random() * 100 + 250}px` }} />
      <div className="p-3 space-y-2">
        <div className="shimmer h-4 w-3/4" />
        <div className="shimmer h-3 w-1/3" />
      </div>
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-3">
          <div className="shimmer w-full h-[500px] md:h-[650px]" />
          <div className="grid grid-cols-4 gap-2">
            {[...Array(4)].map((_, i) => <div key={i} className="shimmer h-24" />)}
          </div>
        </div>
        <div className="space-y-6 pt-4">
          <div className="shimmer h-8 w-2/3" />
          <div className="shimmer h-6 w-1/4" />
          <div className="space-y-2">
            <div className="shimmer h-4 w-full" />
            <div className="shimmer h-4 w-5/6" />
            <div className="shimmer h-4 w-4/6" />
          </div>
          <div className="shimmer h-14 w-full" />
        </div>
      </div>
    </div>
  )
}

export function TextSkeleton({ className = '' }) {
  return <div className={`shimmer ${className}`} />
}
