import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { FaInstagram, FaTiktok, FaPinterest } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-sans font-black text-4xl md:text-5xl tracking-[-0.04em] text-off-white mb-4">
              SAVANA
            </h2>
            <p className="text-warm-gray font-body text-sm leading-relaxed max-w-xs mb-6">
              Premium unisex streetwear for those who wear their identity. No rules. All vibe.
            </p>
            {/* Newsletter */}
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="input-field flex-1 text-xs"
              />
              <button className="bg-muted-purple text-off-white px-4 flex items-center hover:bg-dusty-blue transition-colors duration-200">
                <HiArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans font-semibold text-xs tracking-widest uppercase text-warm-gray mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {['All Products', 'Hoodies', 'Tees', 'Oversized', 'Bottoms', 'Accessories'].map(item => (
                <li key={item}>
                  <Link to="/shop" className="text-sm text-warm-gray hover:text-off-white transition-colors font-body">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-xs tracking-widest uppercase text-warm-gray mb-4">
              Info
            </h4>
            <ul className="space-y-3">
              {['About', 'Sizing Guide', 'Shipping & Returns', 'Contact', 'Careers'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-warm-gray hover:text-off-white transition-colors font-body">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-gray text-xs font-mono tracking-wider">
            © 2024 SAVANA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-warm-gray hover:text-off-white transition-colors">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="text-warm-gray hover:text-off-white transition-colors">
              <FaTiktok size={18} />
            </a>
            <a href="#" className="text-warm-gray hover:text-off-white transition-colors">
              <FaPinterest size={18} />
            </a>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-warm-gray text-xs font-mono hover:text-off-white transition-colors">Privacy</a>
            <a href="#" className="text-warm-gray text-xs font-mono hover:text-off-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
