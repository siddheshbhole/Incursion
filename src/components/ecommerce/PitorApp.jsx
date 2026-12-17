import React, { useMemo, useState } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Package,
  AlertTriangle,
} from 'lucide-react';
import { useMultiverse } from '../../context/MultiverseContext';

export default function PitorApp({ overridePage } = {}) {
  const {
    ecomPage: ctxEcomPage,
    setEcomPage,
    setUniverse,
    setWmsPage,
    selectedProductId,
    setSelectedProductId,
    products,
    orders,
    cart,
    wishlist,
    profile,
    setProfile,
    getAvailableStock,
    addToCart,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    placeOrder,
    activeIncursion,
    triggerIncursion,
  } = useMultiverse();

  const ecomPage = overridePage || ctxEcomPage;

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState('featured');
  const [checkoutForm, setCheckoutForm] = useState({
    name: profile.name,
    email: profile.email,
    address: profile.address,
  });
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [formError, setFormError] = useState('');

  const isDataDistorted = activeIncursion?.type === 'DATA_DISTORTION';
  const isCrossUniverse = activeIncursion?.type === 'CROSS_UNIVERSE_INTERRUPTION';

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const cartTotal = cart.reduce((sum, c) => {
    const p = products.find((prod) => prod.id === c.productId);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
        const matchesStock = !inStockOnly || getAvailableStock(p) > 0;
        const matchesPrice = p.price <= maxPrice;
        return matchesSearch && matchesCat && matchesStock && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, search, categoryFilter, inStockOnly, maxPrice, sortBy]);

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0];

  const handleAddWithAnomaly = (productId) => {
    if (activeIncursion?.type === 'BUTTON_ANOMALY') {
      triggerIncursion();
    }
    addToCart(productId, 1);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!checkoutForm.name.trim() || !checkoutForm.email.trim() || !checkoutForm.address.trim()) {
      setFormError('Please fill in all shipping fields.');
      return;
    }
    setFormError('');
    const order = placeOrder(checkoutForm);
    if (order) {
      setConfirmedOrder(order);
      setEcomPage('confirmation');
    }
  };

  return (
    <div className="ecom-shell">
      {/* Sub-navigation bar */}
      <div className="ecom-subnav">
        <div className="ecom-subnav-links">
          {[
            { id: 'home', label: 'Home' },
            { id: 'catalog', label: 'Catalog' },
            { id: 'orders', label: `My Orders (${orders.length})` },
            { id: 'wishlist', label: `Wishlist (${wishlist.length})` },
            { id: 'profile', label: 'Profile' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setEcomPage(tab.id)}
              className={`ecom-tab ${ecomPage === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
          {/* Colliding WMS Route */}
          <button
            onClick={() => {
              setUniverse('wms');
              setWmsPage('inventory');
            }}
            className="collision-link"
            title="Colliding route from 3DLogistiX"
          >
            [WMS://Stock_Bins]
          </button>
        </div>

        <div className="ecom-subnav-actions">
          <div className="ecom-search-box">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search products or leaked SKUs..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (ecomPage !== 'catalog') setEcomPage('catalog');
              }}
            />
          </div>
          <button onClick={() => setEcomPage('cart')} className="ecom-cart-btn">
            <ShoppingBag size={15} />
            <span>Cart ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Cross-Universe Interruption Banner */}
      {isCrossUniverse && (
        <div className="collision-banner">
          <AlertTriangle size={15} />
          <span>
            CROSS-UNIVERSE LEAK: Warehouse Zone A-12 &amp; B-01 telemetry bleeding into PITOR Storefront.
          </span>
          <button
            onClick={() => {
              setUniverse('wms');
              setWmsPage('dashboard');
            }}
            className="btn-outline-sm"
          >
            Inspect in 3DLogistiX
          </button>
        </div>
      )}

      {/* HOME VIEW */}
      {ecomPage === 'home' && (
        <div className="ecom-content">
          <div className="ecom-hero">
            <div className="ecom-hero-left">
              <div className="eyebrow">UNIVERSE A // PITOR.STORE</div>
              <h1>Precision Objects for Everyday Work.</h1>
              <p>
                Curated electronics, apparel, and workspace essentials—directly synchronized with
                live 3DLogistiX warehouse stock.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button onClick={() => setEcomPage('catalog')} className="btn-primary">
                  Explore Catalog <ArrowRight size={15} />
                </button>
                <button onClick={() => setEcomPage('orders')} className="btn-secondary">
                  Track Orders
                </button>
              </div>
            </div>

            {/* Colliding Warehouse Telemetry Card inside E-commerce Hero */}
            <div className="ecom-hero-collision-card">
              <div className="collision-tag">LIVE WMS SYNC // BIN TELEMETRY</div>
              <div className="collision-metrics">
                <div>
                  <span className="label">Total Physical Units</span>
                  <span className="value">
                    {isDataDistorted
                      ? '99,999?'
                      : products.reduce((s, p) => s + p.physicalStock, 0)}
                  </span>
                </div>
                <div>
                  <span className="label">Reserved in Carts/Orders</span>
                  <span className="value">
                    {products.reduce((s, p) => s + p.reservedStock, 0)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setUniverse('wms');
                  setWmsPage('orders');
                }}
                className="btn-link"
              >
                Open Fulfilment Queue →
              </button>
            </div>
          </div>

          <div className="section-header">
            <h2>Featured Releases</h2>
            <button onClick={() => setEcomPage('catalog')} className="btn-link">
              View all {products.length} products →
            </button>
          </div>

          <div className="product-grid">
            {products.slice(0, 4).map((p) => {
              const avail = getAvailableStock(p);
              const inWish = wishlist.includes(p.id);
              return (
                <div key={p.id} className="product-card">
                  <div className="product-card-top">
                    <span className="cat-pill">{p.category}</span>
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className={`icon-btn ${inWish ? 'wished' : ''}`}
                      title="Toggle Wishlist"
                    >
                      <Heart size={15} fill={inWish ? '#dc2626' : 'none'} />
                    </button>
                  </div>
                  <h3
                    onClick={() => {
                      setSelectedProductId(p.id);
                      setEcomPage('product');
                    }}
                    className="product-title"
                  >
                    {p.name}
                  </h3>
                  <p className="product-desc">{p.description}</p>
                  <div className="wms-leak-line">
                    SKU: {p.sku} · Bin {p.bin} · {avail} avail
                  </div>
                  <div className="product-card-footer">
                    <span className="price">${isDataDistorted ? 'ERR' : p.price}</span>
                    <button
                      onClick={() => handleAddWithAnomaly(p.id)}
                      disabled={avail === 0}
                      className="btn-primary-sm"
                    >
                      {avail === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CATALOG VIEW */}
      {ecomPage === 'catalog' && (
        <div className="ecom-content">
          <div className="catalog-layout">
            <aside className="catalog-filters">
              <h3>Filters</h3>
              <div className="filter-group">
                <label>Category</label>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`filter-pill ${categoryFilter === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="filter-group">
                <label>Max Price: ${maxPrice}</label>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>

              <div className="filter-group">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>In Stock Only</span>
                </label>
              </div>

              <div className="filter-group">
                <label>Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </aside>

            <div>
              <div className="section-header">
                <h2>Catalog ({filteredProducts.length})</h2>
              </div>
              <div className="product-grid">
                {filteredProducts.map((p) => {
                  const avail = getAvailableStock(p);
                  const inWish = wishlist.includes(p.id);
                  return (
                    <div key={p.id} className="product-card">
                      <div className="product-card-top">
                        <span className="cat-pill">{p.category}</span>
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className={`icon-btn ${inWish ? 'wished' : ''}`}
                        >
                          <Heart size={15} fill={inWish ? '#dc2626' : 'none'} />
                        </button>
                      </div>
                      <h3
                        onClick={() => {
                          setSelectedProductId(p.id);
                          setEcomPage('product');
                        }}
                        className="product-title"
                      >
                        {p.name}
                      </h3>
                      <p className="product-desc">{p.description}</p>
                      <div className="wms-leak-line">
                        {p.sku} · {avail} in stock (Bin {p.bin})
                      </div>
                      <div className="product-card-footer">
                        <span className="price">${p.price}</span>
                        <button
                          onClick={() => handleAddWithAnomaly(p.id)}
                          disabled={avail === 0}
                          className="btn-primary-sm"
                        >
                          {avail === 0 ? 'Sold Out' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT DETAIL VIEW */}
      {ecomPage === 'product' && selectedProduct && (
        <div className="ecom-content">
          <button onClick={() => setEcomPage('catalog')} className="btn-link" style={{ marginBottom: 16 }}>
            ← Back to Catalog
          </button>
          <div className="product-detail-card">
            <div>
              <span className="cat-pill">{selectedProduct.category}</span>
              <h1 style={{ fontSize: 32, margin: '10px 0' }}>{selectedProduct.name}</h1>
              <p style={{ color: '#475569', lineHeight: 1.6, maxWidth: 540 }}>
                {selectedProduct.description}
              </p>
              <div style={{ fontSize: 28, fontWeight: 700, margin: '18px 0' }}>
                ${selectedProduct.price}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => handleAddWithAnomaly(selectedProduct.id)}
                  disabled={getAvailableStock(selectedProduct) === 0}
                  className="btn-primary"
                >
                  Add to Cart
                </button>
                <button onClick={() => toggleWishlist(selectedProduct.id)} className="btn-secondary">
                  {wishlist.includes(selectedProduct.id) ? 'Remove from Wishlist' : 'Save to Wishlist'}
                </button>
              </div>
            </div>

            {/* Colliding WMS Stock Breakdown */}
            <div className="wms-leak-panel">
              <div className="collision-tag">3DLOGISTIX LIVE RECORD</div>
              <div className="leak-row"><span>SKU</span><strong>{selectedProduct.sku}</strong></div>
              <div className="leak-row"><span>Warehouse Bin</span><strong>{selectedProduct.bin}</strong></div>
              <div className="leak-row"><span>Supplier</span><strong>{selectedProduct.supplier}</strong></div>
              <div className="leak-row"><span>Physical Stock</span><strong>{selectedProduct.physicalStock}</strong></div>
              <div className="leak-row"><span>Reserved Stock</span><strong>{selectedProduct.reservedStock}</strong></div>
              <div className="leak-row highlight">
                <span>Available Stock</span>
                <strong>{getAvailableStock(selectedProduct)}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART VIEW */}
      {ecomPage === 'cart' && (
        <div className="ecom-content">
          <h2 style={{ marginBottom: 16 }}>Shopping Cart ({cartCount})</h2>
          {cart.length === 0 ? (
            <div className="empty-state">
              <p>Your cart is empty.</p>
              <button onClick={() => setEcomPage('catalog')} className="btn-primary" style={{ marginTop: 12 }}>
                Browse Products
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((c) => {
                  const p = products.find((prod) => prod.id === c.productId);
                  if (!p) return null;
                  return (
                    <div key={c.productId} className="cart-row">
                      <div>
                        <strong>{p.name}</strong>
                        <div className="wms-leak-line">${p.price} · Bin {p.bin}</div>
                      </div>
                      <div className="qty-controls">
                        <button onClick={() => updateCartQty(p.id, -1)} className="icon-btn">
                          <Minus size={14} />
                        </button>
                        <span>{c.qty}</span>
                        <button onClick={() => updateCartQty(p.id, 1)} className="icon-btn">
                          <Plus size={14} />
                        </button>
                        <button onClick={() => removeFromCart(p.id)} className="icon-btn danger">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="leak-row"><span>Subtotal</span><strong>${cartTotal}</strong></div>
                <div className="leak-row"><span>Shipping</span><strong>Free</strong></div>
                <div className="leak-row highlight"><span>Total</span><strong>${cartTotal}</strong></div>
                <button
                  onClick={() => setEcomPage('checkout')}
                  className="btn-primary"
                  style={{ width: '100%', marginTop: 14, justifyContent: 'center' }}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WISHLIST VIEW */}
      {ecomPage === 'wishlist' && (
        <div className="ecom-content">
          <h2 style={{ marginBottom: 16 }}>Wishlist ({wishlist.length})</h2>
          <div className="product-grid">
            {wishlist.map((id) => {
              const p = products.find((prod) => prod.id === id);
              if (!p) return null;
              return (
                <div key={p.id} className="product-card">
                  <h3>{p.name}</h3>
                  <p className="price">${p.price}</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button onClick={() => addToCart(p.id, 1)} className="btn-primary-sm">
                      Move to Cart
                    </button>
                    <button onClick={() => toggleWishlist(p.id)} className="btn-secondary-sm">
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CHECKOUT VIEW */}
      {ecomPage === 'checkout' && (
        <div className="ecom-content">
          <h2 style={{ marginBottom: 16 }}>Checkout</h2>
          <form onSubmit={handleCheckoutSubmit} className="checkout-form">
            {formError && <div className="form-error">{formError}</div>}
            <label>
              Full Name
              <input
                type="text"
                value={checkoutForm.name}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={checkoutForm.email}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
              />
            </label>
            <label>
              Shipping Address
              <input
                type="text"
                value={checkoutForm.address}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
              />
            </label>
            <button type="submit" className="btn-primary">
              Place Order (${cartTotal})
            </button>
          </form>
        </div>
      )}

      {/* ORDER CONFIRMATION */}
      {ecomPage === 'confirmation' && confirmedOrder && (
        <div className="ecom-content">
          <div className="empty-state">
            <CheckCircle2 size={40} color="#16a34a" />
            <h2 style={{ marginTop: 10 }}>Order Confirmed: {confirmedOrder.id}</h2>
            <p style={{ color: '#475569', marginTop: 6 }}>
              Stock has been reserved in 3DLogistiX and queued for warehouse picking.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16 }}>
              <button onClick={() => setEcomPage('orders')} className="btn-primary">
                Track My Order
              </button>
              <button
                onClick={() => {
                  setUniverse('wms');
                  setWmsPage('orders');
                }}
                className="btn-secondary"
              >
                View in 3DLogistiX WMS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MY ORDERS & TRACKING */}
      {ecomPage === 'orders' && (
        <div className="ecom-content">
          <h2 style={{ marginBottom: 16 }}>My Orders &amp; Live Fulfilment Tracking</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            {orders.map((ord) => (
              <div key={ord.id} className="order-row-card">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Package size={16} color="#0b5ed7" />
                    <strong>{ord.id}</strong>
                    <span className="status-badge">{ord.status}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#475569', marginTop: 4 }}>
                    {ord.items.map((i) => `${i.qty}× ${i.name}`).join(', ')} · {ord.address}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong>${ord.total}</strong>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{ord.createdAt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CUSTOMER PROFILE */}
      {ecomPage === 'profile' && (
        <div className="ecom-content">
          <h2 style={{ marginBottom: 16 }}>Customer Profile</h2>
          <div className="checkout-form">
            <label>
              Name
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </label>
            <label>
              Default Shipping Address
              <input
                type="text"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
