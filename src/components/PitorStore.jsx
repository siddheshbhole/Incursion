import React from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  Monitor,
  Shirt,
  Sofa,
  Sparkles,
  Dumbbell,
  Gamepad2,
  Car,
  BookOpen,
  HeartPulse,
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  ChevronRight,
  Smartphone,
  Watch,
  Camera,
  Backpack,
} from 'lucide-react';

const categoriesSidebar = [
  { name: 'Electronics', icon: Monitor },
  { name: 'Fashion', icon: Shirt },
  { name: 'Home & Living', icon: Sofa },
  { name: 'Beauty & Personal Care', icon: Sparkles },
  { name: 'Sports & Outdoors', icon: Dumbbell },
  { name: 'Toys & Games', icon: Gamepad2 },
  { name: 'Automotive', icon: Car },
  { name: 'Books & Stationery', icon: BookOpen },
  { name: 'Health & Wellness', icon: HeartPulse },
];

const shopByCategory = [
  { name: 'Electronics', icon: Smartphone, color: '#2563eb', bg: '#eff6ff' },
  { name: 'Fashion', icon: Shirt, color: '#ea580c', bg: '#fff7ed' },
  { name: 'Home & Living', icon: Sofa, color: '#475569', bg: '#f1f5f9' },
  { name: 'Beauty', icon: Sparkles, color: '#db2777', bg: '#fdf2f8' },
  { name: 'Sports', icon: Dumbbell, color: '#16a34a', bg: '#f0fdf4' },
  { name: 'Toys & Games', icon: Gamepad2, color: '#ca8a04', bg: '#fefce8' },
  { name: 'Automotive', icon: Car, color: '#334155', bg: '#f8fafc' },
  { name: 'Books', icon: BookOpen, color: '#4f46e5', bg: '#eef2ff' },
];

const bestSellers = [
  {
    name: 'Wireless Earbuds Pro',
    price: '$129.00',
    icon: Headphones,
    exposedHtml: '<span class="sku">SKU-8821</span>',
  },
  {
    name: 'Smart Watch Series 7',
    price: '$249.00',
    icon: Watch,
    normalDesc: 'AMOLED display, 7-day battery',
  },
  {
    name: 'Laptop Backpack',
    price: '$59.00',
    icon: Backpack,
    exposedHtml: '<div data-wms="stock:0">ERR_SYNC</div>',
  },
  {
    name: 'Running Shoes',
    price: '$89.00',
    icon: Dumbbell,
    normalDesc: 'Lightweight breathable mesh',
  },
  {
    name: 'Digital Camera 4K',
    price: '$549.00',
    icon: Camera,
    normalDesc: '24MP sensor, optical zoom',
  },
];

export default function PitorStore({ onTriggerChaos, onCrossToWMS, onNavigate, vanishedButtons }) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const isVanished = (id) => vanishedButtons.includes(id);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) onNavigate('shop');
  };

  return (
    <section id="pitor-section" className="pitor-wrapper">
      {/* Black Corruption Spots */}
      <div className="black-spot" style={{ width: 42, height: 42, top: 96, right: '16%' }} />
      <div className="black-spot" style={{ width: 58, height: 58, bottom: 75, left: '24%' }} />

      {/* Top Header */}
      <header className="pitor-topbar">
        <div className="pitor-container">
          <div className="pitor-header-row">
            <div className="pitor-logo">
              <div className="pitor-logo-mark">P</div>
              <span className="pitor-logo-text">PITOR</span>
            </div>

            <form className="pitor-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="pitor-search-icon" style={{ cursor: 'pointer' }}>
                <Search size={16} />
              </button>
            </form>

            <div className="pitor-actions">
              <button onClick={onTriggerChaos} className="pitor-action-btn" style={{ cursor: 'pointer' }}>
                <User size={20} />
                <span>Account</span>
              </button>
              <button
                onClick={onTriggerChaos}
                className={`pitor-action-btn ${
                  isVanished('pitor-wishlist') ? 'btn-vanished' : 'btn-visible'
                }`}
                style={{ cursor: 'pointer' }}
              >
                <Heart size={20} />
                <span>Wishlist</span>
              </button>
              <button
                onClick={onCrossToWMS}
                className="pitor-action-btn"
                style={{ cursor: 'pointer' }}
                title="Mixed path -> redirects to 3DLogistiX"
              >
                <ShoppingCart size={20} />
                <span className="pitor-cart-badge">0</span>
                <span>Cart</span>
              </button>
            </div>
          </div>

          <div className="pitor-nav-row">
            <button onClick={() => onNavigate('shop')} className="pitor-browse-btn" style={{ cursor: 'pointer' }}>
              <Menu size={16} />
              <span>Browse Categories</span>
            </button>

            <nav className="pitor-nav-links">
              <button onClick={() => onNavigate(null)} className="active" style={{ cursor: 'pointer' }}>Home</button>
              <button onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>
                Shop
              </button>
              <button
                onClick={onTriggerChaos}
                className={isVanished('pitor-deals') ? 'btn-vanished' : 'btn-visible'}
                style={{ cursor: 'pointer' }}
              >
                Deals
              </button>
              <button onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>New Arrivals</button>
              <button onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>Best Sellers</button>
              <button
                onClick={onCrossToWMS}
                style={{ cursor: 'pointer', fontWeight: 600, color: '#0b5ed7' }}
                title="Mixed Path: Jumps to 3DLogistiX"
              >
                Track Order
              </button>
              <button onClick={onTriggerChaos} style={{ cursor: 'pointer' }}>Contact Us</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pitor-container">
        <div className="pitor-main-grid">
          {/* Left Sidebar */}
          <aside className="pitor-sidebar">
            {categoriesSidebar.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.name}
                  onClick={() => onNavigate('shop')}
                  className="pitor-sidebar-item"
                  style={{ cursor: 'pointer' }}
                >
                  <Icon size={15} color="#6b7280" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
            <div className="pitor-sidebar-footer">
              <button
                onClick={onTriggerChaos}
                className="pitor-sidebar-item"
                style={{ justifyContent: 'space-between', cursor: 'pointer', fontWeight: 500 }}
              >
                <span>View All Categories</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </aside>

          {/* Right Main Column */}
          <div>
            {/* Hero Banner */}
            <div className="pitor-hero">
              <div>
                <div className="pitor-hero-eyebrow">WELCOME TO PITOR</div>
                <h1>Discover. Shop. Enjoy.</h1>
                <p>Find the best products at the best prices. Fast delivery. Easy returns.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button
                    onClick={onTriggerChaos}
                    className={`pitor-shop-btn ${
                      isVanished('pitor-shop-now') ? 'btn-vanished' : 'btn-visible'
                    }`}
                  >
                    Shop Now
                  </button>
                  <span className="exposed-html">{'<button onclick="wms_sync()">ERR_409</button>'}</span>
                </div>
              </div>

              {/* Clean Product Showcase */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ background: '#fff', padding: 18, borderRadius: 16, boxShadow: '0 8px 20px rgba(15,23,42,0.08)' }}>
                  <Headphones size={48} color="#334155" />
                </div>
                <div style={{ background: '#fff', padding: 18, borderRadius: 16, boxShadow: '0 8px 20px rgba(15,23,42,0.08)' }}>
                  <Watch size={48} color="#0b5ed7" />
                </div>
                <div style={{ background: '#fff', padding: 18, borderRadius: 16, boxShadow: '0 8px 20px rgba(15,23,42,0.08)' }}>
                  <Smartphone size={48} color="#1e293b" />
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pitor-trust-bar">
              <div className="pitor-trust-item">
                <Truck size={22} color="#0b5ed7" />
                <div>
                  <div className="pitor-trust-title">Free Shipping</div>
                  <div className="pitor-trust-sub">On orders over $50</div>
                </div>
              </div>
              <div className="pitor-trust-item">
                <ShieldCheck size={22} color="#0b5ed7" />
                <div>
                  <div className="pitor-trust-title">Secure Payments</div>
                  <div className="pitor-trust-sub">100% protected</div>
                </div>
              </div>
              <div className="pitor-trust-item">
                <RotateCcw size={22} color="#0b5ed7" />
                <div>
                  <div className="pitor-trust-title">Easy Returns</div>
                  <div className="pitor-trust-sub">30-day return policy</div>
                </div>
              </div>
              <div className="pitor-trust-item">
                <Headphones size={22} color="#0b5ed7" />
                <div>
                  <div className="pitor-trust-title">24/7 Support</div>
                  <div className="pitor-trust-sub">Always here to help</div>
                </div>
              </div>
            </div>

            {/* Shop by Category */}
            <div className="pitor-section-head">
              <h2>Shop by Category</h2>
              <button onClick={onCrossToWMS} className="pitor-view-all" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                View All <ChevronRight size={15} />
              </button>
            </div>
            <div className="pitor-cat-grid">
              {shopByCategory.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name} className="pitor-cat-card">
                    <div className="pitor-cat-thumb" style={{ background: item.bg }}>
                      <Icon size={24} color={item.color} />
                    </div>
                    <span className="pitor-cat-name">{item.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Best Sellers */}
            <div className="pitor-section-head">
              <h2>Best Sellers</h2>
              <button onClick={onTriggerChaos} className="pitor-view-all">
                View All
              </button>
            </div>
            <div className="pitor-best-grid">
              {bestSellers.map((prod) => {
                const Icon = prod.icon;
                return (
                  <div key={prod.name} className="pitor-product-card">
                    <div className="pitor-product-img">
                      <Icon size={36} color="#334155" />
                    </div>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: '#111827' }}>{prod.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#0b5ed7', marginTop: 3 }}>
                        {prod.price}
                      </div>
                      {prod.exposedHtml ? (
                        <div className="exposed-html" style={{ marginTop: 6 }}>
                          {prod.exposedHtml}
                        </div>
                      ) : (
                        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>{prod.normalDesc}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
