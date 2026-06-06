# SAVANA 🖤

> **Premium Gen-Z Unisex Streetwear** — Where comfort meets identity.

![Savana Banner](https://images.unsplash.com/photo-1529139574466-a303027614a2?w=1200&q=80)

---

## Brand

Savana is a premium streetwear brand built for Gen Z — bold, unisex, and unapologetically authentic. Inspired by Pinterest boards and urban culture, every piece is designed for those who wear their identity on their sleeve (literally).

---

## Features

### 🛒 Customer
- Masonry Pinterest-style product grid
- Hero carousel with animated transitions
- Product detail page with image gallery, size selector, color swatches
- Cart drawer (slide-in from right)
- Wishlist toggle
- Instant search overlay with live results
- Category filtering & price sorting
- Checkout with multi-step flow (Shipping → Payment → Review)
- Order success page with order tracking info

### 🛠 Admin
- Dashboard with revenue, orders, product stats
- Product CRUD (create/edit/delete with modal)
- Image URL management
- Order management with status updates
- Protected admin routes

### ✨ UX/DX
- Skeleton loaders everywhere
- Toast notifications (react-hot-toast)
- JWT auth with localStorage persistence
- Responsive (mobile-first)
- Smooth scroll + sticky navbar
- CSS animations: fade-in, slide-up, shimmer
- Image hover swap (product cards)
- Free shipping progress bar in cart

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| State | Redux Toolkit |
| Routing | React Router v6 |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT (localStorage) |
| Notifications | react-hot-toast |
| Icons | react-icons |

---

## Project Structure

```
savana/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── wishlist.js
│   ├── middleware/
│   │   └── auth.js
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/      # Navbar, Footer
│   │   │   ├── common/      # SearchOverlay, Skeleton, ProtectedRoute
│   │   │   ├── shop/        # ProductCard
│   │   │   └── cart/        # CartDrawer
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ShopPage.jsx
│   │   │   ├── ProductPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderSuccessPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── store/
│   │   │   ├── store.js
│   │   │   └── slices/      # auth, cart, wishlist, ui
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── package.json
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`) or MongoDB Atlas URI

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/savana.git
cd savana

# Install root deps (concurrently)
npm install

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Configure Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

`.env` contents:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/savana
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### 3. Seed Demo Data

```bash
cd backend
npm run seed
```

This creates:
- 12 curated streetwear products
- Admin account: `admin@savana.com` / `admin123`
- Demo user: `user@savana.com` / `user123`

### 4. Run Dev Servers

From the root `/savana` directory:

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend** → http://localhost:5000
- **Frontend** → http://localhost:5173

Or run separately:
```bash
npm run dev:backend   # API only
npm run dev:frontend  # React only
```

---

## API Routes

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (protected) |

### Products
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/products` | Get all (supports ?category, ?search, ?sort, ?minPrice, ?maxPrice, ?featured) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |

### Cart
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/add` | Add item |
| PUT | `/api/cart/update` | Update quantity |
| DELETE | `/api/cart/remove/:itemId` | Remove item |
| DELETE | `/api/cart/clear` | Clear cart |

### Orders
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/orders` | Place order |
| GET | `/api/orders/my` | Get user's orders |
| GET | `/api/orders/:id` | Get order by ID |
| GET | `/api/orders` | Get all orders (admin) |
| PUT | `/api/orders/:id/status` | Update status (admin) |

### Wishlist
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/wishlist` | Get wishlist |
| POST | `/api/wishlist/toggle/:productId` | Toggle item |

---

## Design System

| Token | Value |
|-------|-------|
| Black | `#0f0f0f` |
| Off-white | `#f5f5f5` |
| Beige | `#e8e0d5` |
| Warm Gray | `#c4b9ad` |
| Muted Purple (accent) | `#9b8fa8` |
| Dusty Blue | `#7a8fa6` |
| Dark Surface | `#1a1a1a` |
| Dark Card | `#222222` |

**Fonts:**
- Display: `Syne` (Google Fonts)
- Body: `DM Sans` (Google Fonts)
- Mono: `Space Mono` (Google Fonts)

---

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy /dist to Vercel
```

### Backend (Railway / Render)
Set environment variables:
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=...
NODE_ENV=production
```

---

## License

MIT © Savana 2024
