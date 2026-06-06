const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/savana';

const products = [
  { title: 'Void Oversized Hoodie', description: 'Drop-shoulder oversized hoodie in heavyweight 380gsm fleece. Unisex fit, boxy silhouette. The kind of piece that anchors an outfit effortlessly.', price: 1899, originalPrice: 2499, category: 'hoodies', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1556306535-38febf6782f7?w=600&q=80'], colors: [{name:'Washed Black',hex:'#1a1a1a'},{name:'Fog Gray',hex:'#b0aba5'}], stock: 45, featured: true, tags: ['oversized','hoodie','premium'] },
  { title: 'Phantom Graphic Tee', description: 'Heavyweight 240gsm cotton tee with distressed phantom print. Boxy cut with dropped shoulders for that effortless streetwear silhouette.', price: 899, originalPrice: null, category: 'tees', sizes: ['XS','S','M','L','XL'], images: ['https://images.unsplash.com/photo-1529391409740-59f2cea08bc6?w=600&q=80'], colors: [{name:'Off White',hex:'#f5f5f0'},{name:'Charcoal',hex:'#2d2d2d'}], stock: 80, featured: true, tags: ['graphic','tee','streetwear'] },
  { title: 'Savana Cargo Pants', description: 'Relaxed-fit cargo pants with utility pockets and adjustable waistband. Crafted in durable ripstop fabric for city wear and beyond.', price: 2299, originalPrice: 2999, category: 'bottoms', sizes: ['S','M','L','XL','XXL'], images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80'], colors: [{name:'Sand',hex:'#c4a882'},{name:'Olive',hex:'#6b7c4d'}], stock: 30, featured: true, tags: ['cargo','pants','utility'] },
  { title: 'Cloud Nine Oversized', description: 'Ultra-soft modal-cotton blend in a relaxed oversized fit. Minimal branding, maximum comfort. Exists at the intersection of loungewear and streetwear.', price: 1199, originalPrice: null, category: 'oversized', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80'], colors: [{name:'Cloud White',hex:'#f0ede8'},{name:'Dusty Lavender',hex:'#9b8fa8'}], stock: 60, featured: true, tags: ['oversized','minimal','comfort'] },
  { title: 'Urban Puffer Jacket', description: 'Lightweight puffer jacket with a street-ready silhouette. Water-resistant shell, warm fill. Designed for the city winter.', price: 3499, originalPrice: 4499, category: 'outerwear', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80'], colors: [{name:'Black',hex:'#0f0f0f'},{name:'Cream',hex:'#e8e0d5'}], stock: 20, featured: false, tags: ['jacket','puffer','winter'] },
  { title: 'Raw Edge Crewneck', description: 'Garment-dyed crewneck with intentional raw edges and slight distress. Each piece unique from washing. Heavyweight 320gsm french terry.', price: 1499, originalPrice: null, category: 'hoodies', sizes: ['S','M','L','XL','XXL'], images: ['https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&q=80'], colors: [{name:'Faded Black',hex:'#2a2a2a'},{name:'Vintage Khaki',hex:'#a89070'}], stock: 35, featured: false, tags: ['crewneck','garment-dyed','raw'] },
  { title: 'Minimal Logo Tee', description: 'Clean, minimal SAVANA wordmark on premium 200gsm Egyptian cotton. The foundational piece of any wardrobe. Unisex regular fit.', price: 699, originalPrice: null, category: 'tees', sizes: ['XS','S','M','L','XL','XXL'], images: ['https://images.unsplash.com/photo-1575886876082-49acef7a9543?w=600&q=80'], colors: [{name:'White',hex:'#f5f5f5'},{name:'Black',hex:'#0f0f0f'},{name:'Beige',hex:'#e8e0d5'}], stock: 120, featured: false, tags: ['minimal','logo','essential'] },
  { title: 'Street Joggers', description: 'Technical joggers with tapered fit, side pockets, and subtle branding. French terry fabric that moves with you. All-day comfort, all-night wear.', price: 1799, originalPrice: 2299, category: 'bottoms', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&q=80'], colors: [{name:'Jet Black',hex:'#0f0f0f'},{name:'Stone',hex:'#b0aba5'}], stock: 50, featured: false, tags: ['joggers','streetwear','comfort'] },
  { title: 'Dad Cap Essential', description: 'Unstructured six-panel cap in washed cotton twill. Low-profile with adjustable strap. The perfect finishing touch.', price: 599, originalPrice: null, category: 'accessories', sizes: ['S','M','L'], images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80'], colors: [{name:'Black',hex:'#0f0f0f'},{name:'Beige',hex:'#e8e0d5'}], stock: 75, featured: false, tags: ['cap','hat','accessories'] },
  { title: 'Nylon Windbreaker', description: 'Lightweight nylon windbreaker with oversized fit and bold color blocking. Packable into its own pocket. Built for movement.', price: 2799, originalPrice: 3499, category: 'outerwear', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80'], colors: [{name:'Black/White',hex:'#1a1a1a'}], stock: 18, featured: true, tags: ['windbreaker','jacket','oversized'] },
  { title: 'Washed Denim Jacket', description: 'Acid-washed denim trucker jacket with a distressed finish. Unisex boxy fit with reinforced stitching.', price: 2999, originalPrice: null, category: 'outerwear', sizes: ['S','M','L','XL'], images: ['https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80'], colors: [{name:'Washed Indigo',hex:'#3d4f6b'}], stock: 25, featured: false, tags: ['denim','jacket','washed'] },
  { title: 'Essential Beanie', description: 'Ribbed-knit beanie in soft merino wool blend. Unisex one-size-fits-most. The crown jewel of winter accessories.', price: 449, originalPrice: null, category: 'accessories', sizes: ['S'], images: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80'], colors: [{name:'Black',hex:'#0f0f0f'},{name:'Cream',hex:'#e8e0d5'},{name:'Lavender',hex:'#9b8fa8'}], stock: 90, featured: false, tags: ['beanie','winter','accessories'] },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected to MongoDB');

  const User = require('./models/User');
  const Product = require('./models/Product');

  // Clear existing
  await User.deleteMany({});
  await Product.deleteMany({});
  console.log('🧹 Cleared existing data');

  // Create admin user
  await User.create({
    name: 'Admin Savana',
    email: 'admin@savana.com',
    password: 'admin123',
    role: 'admin'
  });

  // Create demo user
  await User.create({
    name: 'Demo User',
    email: 'user@savana.com',
    password: 'user123',
    role: 'user'
  });

  console.log('👤 Users created');

  // Create products
  await Product.insertMany(products);
  console.log(`🛍️  ${products.length} products created`);

  console.log('\n✅ Seed complete!');
  console.log('📧 Admin: admin@savana.com / admin123');
  console.log('📧 User:  user@savana.com / user123');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
