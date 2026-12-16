import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const MultiverseContext = createContext(null);

const STORAGE_KEY = 'multiverse_merge_v1';

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    sku: 'PT-EL-8821',
    name: 'Studio Wireless Headphones',
    category: 'Electronics',
    price: 189,
    physicalStock: 24,
    reservedStock: 2,
    bin: 'A-12-04',
    supplier: 'Apex Acoustics',
    rating: 4.8,
    description: 'Active noise-cancelling over-ear headphones with 40h battery and spatial audio.',
  },
  {
    id: 'prod-2',
    sku: 'PT-EL-4410',
    name: 'Chronos Smart Watch S7',
    category: 'Electronics',
    price: 249,
    physicalStock: 14,
    reservedStock: 1,
    bin: 'A-04-02',
    supplier: 'Chronos Labs',
    rating: 4.7,
    description: 'AMOLED sapphire display, heart-rate & GPS telemetry, 7-day battery.',
  },
  {
    id: 'prod-3',
    sku: 'PT-EL-9902',
    name: 'Stealth Gaming Laptop 16"',
    category: 'Electronics',
    price: 1499,
    physicalStock: 6,
    reservedStock: 1,
    bin: 'B-01-01',
    supplier: 'Vanguard Systems',
    rating: 4.9,
    description: '16-core processor, 32GB RAM, 1TB NVMe, 240Hz calibrated display.',
  },
  {
    id: 'prod-4',
    sku: 'PT-FA-2219',
    name: 'Merino Wool Overshirt',
    category: 'Fashion',
    price: 115,
    physicalStock: 32,
    reservedStock: 0,
    bin: 'C-08-11',
    supplier: 'Nordic Loom',
    rating: 4.6,
    description: 'Tailored heavyweight merino overshirt with horn buttons.',
  },
  {
    id: 'prod-5',
    sku: 'PT-HL-3305',
    name: 'Minimalist Ceramic Desk Lamp',
    category: 'Home & Living',
    price: 78,
    physicalStock: 4,
    reservedStock: 1,
    bin: 'D-02-09',
    supplier: 'Atelier Form',
    rating: 4.5,
    description: 'Matte stoneware base with warm dimmable LED diffuser.',
  },
  {
    id: 'prod-6',
    sku: 'PT-SP-5512',
    name: 'Carbon Trail Running Shoes',
    category: 'Sports',
    price: 145,
    physicalStock: 19,
    reservedStock: 0,
    bin: 'E-05-03',
    supplier: 'Stride Dynamics',
    rating: 4.8,
    description: 'Responsive nitrogen-infused midsole with Vibram outsole.',
  },
  {
    id: 'prod-7',
    sku: 'PT-EL-7741',
    name: 'Mechanical Tactile Keyboard',
    category: 'Electronics',
    price: 159,
    physicalStock: 9,
    reservedStock: 0,
    bin: 'A-14-07',
    supplier: 'Keycraft Co.',
    rating: 4.9,
    description: 'CNC aluminum chassis, hot-swappable tactile switches, PBT keycaps.',
  },
  {
    id: 'prod-8',
    sku: 'PT-HL-6620',
    name: 'Modular Travel Backpack 28L',
    category: 'Home & Living',
    price: 135,
    physicalStock: 3,
    reservedStock: 0,
    bin: 'C-11-02',
    supplier: 'Nomad Gear',
    rating: 4.7,
    description: 'Weatherproof ballistic nylon with suspended 16" laptop sleeve.',
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-9041',
    customerName: 'Aarav Mehta',
    email: 'aarav@pitor.store',
    address: '42 Mercer St, Sydney NSW',
    items: [{ productId: 'prod-1', name: 'Studio Wireless Headphones', qty: 2, price: 189 }],
    total: 378,
    status: 'Picking',
    createdAt: '2026-12-16 09:12',
  },
  {
    id: 'ORD-9042',
    customerName: 'Elena Vance',
    email: 'elena@pitor.store',
    address: '18 Harbor Blvd, Melbourne VIC',
    items: [{ productId: 'prod-3', name: 'Stealth Gaming Laptop 16"', qty: 1, price: 1499 }],
    total: 1499,
    status: 'Pending',
    createdAt: '2026-12-16 10:05',
  },
];

const INITIAL_SUPPLIERS = [
  { id: 'SUP-1', name: 'Apex Acoustics', leadTime: '3 days', reliability: '98.4%', status: 'Active' },
  { id: 'SUP-2', name: 'Vanguard Systems', leadTime: '5 days', reliability: '95.1%', status: 'Active' },
  { id: 'SUP-3', name: 'Atelier Form', leadTime: '7 days', reliability: '89.0%', status: 'Delayed' },
  { id: 'SUP-4', name: 'Nordic Loom', leadTime: '4 days', reliability: '97.2%', status: 'Active' },
];

const INITIAL_LOCATIONS = [
  { zone: 'Zone A — Electronics', bins: 48, occupied: 41, temp: '20.4°C' },
  { zone: 'Zone B — High-Value', bins: 24, occupied: 18, temp: '19.8°C' },
  { zone: 'Zone C — Apparel & Gear', bins: 60, occupied: 44, temp: '21.0°C' },
  { zone: 'Zone D — Fragile / Home', bins: 36, occupied: 29, temp: '20.1°C' },
];

const INITIAL_STAFF = [
  { id: 'STF-1', name: 'Marcus Chen', role: 'Shift Lead', zone: 'Zone A', status: 'On Duty' },
  { id: 'STF-2', name: 'Priya Nair', role: 'Picker / Packer', zone: 'Zone B', status: 'On Duty' },
  { id: 'STF-3', name: 'Liam O’Connor', role: 'Dispatch Officer', zone: 'Dock 2', status: 'On Duty' },
  { id: 'STF-4', name: 'Sofia Alvarez', role: 'Inventory Auditor', zone: 'Zone D', status: 'Break' },
];

const INCURSION_EVENTS = [
  'PAGE_DISAPPEARANCE',
  'RANDOM_REFRESH',
  'INTERFACE_COLLAPSE',
  'NAVIGATION_GLITCH',
  'BUTTON_ANOMALY',
  'SYSTEM_CRASH',
  'DATA_DISTORTION',
  'VISUAL_CORRUPTION',
  'COMPONENT_INTERRUPTION',
  'CROSS_UNIVERSE_INTERRUPTION',
];

export function MultiverseProvider({ children }) {
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saved = loadSaved();

  const [universe, setUniverse] = useState('ecommerce'); // 'ecommerce' | 'wms'
  const [ecomPage, setEcomPage] = useState('home'); // 'home' | 'catalog' | 'product' | 'cart' | 'wishlist' | 'checkout' | 'orders' | 'profile'
  const [wmsPage, setWmsPage] = useState('dashboard'); // 'dashboard' | 'inventory' | 'orders' | 'suppliers' | 'locations' | 'analytics' | 'staff'
  const [selectedProductId, setSelectedProductId] = useState('prod-1');

  const [products, setProducts] = useState(saved?.products || INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(saved?.orders || INITIAL_ORDERS);
  const [cart, setCart] = useState(saved?.cart || []);
  const [wishlist, setWishlist] = useState(saved?.wishlist || ['prod-3']);
  const [suppliers] = useState(INITIAL_SUPPLIERS);
  const [locations] = useState(INITIAL_LOCATIONS);
  const [staff, setStaff] = useState(saved?.staff || INITIAL_STAFF);
  const [stockLogs, setStockLogs] = useState(
    saved?.stockLogs || [
      { id: 'LOG-1', sku: 'PT-EL-8821', type: 'STOCK_IN', qty: 10, note: 'Restock from Apex Acoustics', time: '08:45' },
    ]
  );
  const [profile, setProfile] = useState(
    saved?.profile || { name: 'Siddhesh K.', email: 'siddhesh@pitor.store', address: '101 Collins St, Melbourne' }
  );

  // Incursion Randomizer State
  const [activeIncursion, setActiveIncursion] = useState(null);
  const [htmlError, setHtmlError] = useState(null);
  const [routeErrorPage, setRouteErrorPage] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const [clickCooldown, setClickCooldown] = useState(false);
  const [toast, setToast] = useState(null);
  const lastEventRef = useRef(null);

  const SAFE_EXTERNAL_SITES = [
    'https://developer.mozilla.org',
    'https://react.dev',
    'https://vite.dev',
    'https://en.wikipedia.org/wiki/Warehouse_management_system',
  ];

  const ERROR_PAGES = [
    { code: '404', title: 'ROUTE_NOT_FOUND', msg: 'The requested PITOR/WMS route collided into void space.' },
    { code: '403', title: 'ACCESS_BOUNDARY_DENIED', msg: 'Warehouse clearance token rejected by Storefront.' },
    { code: '500', title: 'INTERNAL_MERGE_FAULT', msg: 'Unhandled exception in inventory-sync daemon.' },
    { code: '504', title: 'CONNECTION_TIMEOUT', msg: 'Upstream fulfilment node failed to respond in 4000ms.' },
  ];

  const HTML_FRAGMENTS = [
    `<div class="incursion-error" id="ERR-${Math.floor(1000 + Math.random() * 9000)}">\n  <h1>UNEXPECTED INCURSION</h1>\n  <p>System boundary corrupted.</p>\n  <div data-state="unstable">\n    Rendering failure detected...\n  </div>\n</div>`,
    `<section data-universe="UNKNOWN">\n  <span class="sku-leak">BIN_OVERFLOW: 0x00F4</span>\n  <!-- Partial DOM desync -->\n  <button disabled>RETRY_SYNC()</button>\n</section>`,
    `<article class="corrupted-node">\n  <h2>ERR_DOM_COLLISION</h2>\n  <code>available = physical - NaN</code>\n  <p>Recovering virtual tree...</p>`,
  ];

  // Automatic frequent HTML error & laggy/crashy incursion loop
  useEffect(() => {
    const autoInterval = setInterval(() => {
      if (activeIncursion || htmlError || routeErrorPage) return;
      const roll = Math.random();
      if (roll < 0.55) {
        const frag = HTML_FRAGMENTS[Math.floor(Math.random() * HTML_FRAGMENTS.length)];
        setHtmlError({ id: `INC-${Date.now().toString().slice(-4)}`, code: frag });
        setTimeout(() => setHtmlError(null), 2800);
      } else if (roll < 0.85) {
        setActiveIncursion({ type: 'VISUAL_CORRUPTION', startedAt: Date.now() });
        setTimeout(() => setActiveIncursion(null), 1400);
      } else {
        setActiveIncursion({ type: 'PAGE_DISAPPEARANCE', startedAt: Date.now() });
        setTimeout(() => setActiveIncursion(null), 10000);
      }
    }, 6500);
    return () => clearInterval(autoInterval);
  }, [activeIncursion, htmlError, routeErrorPage]);

  // Independent 50% HTML Error & 60% Website/Error-Page checks on qualifying clicks
  const triggerQualifyingClick = () => {
    if (clickCooldown || activeIncursion || htmlError || routeErrorPage) return;
    setClickCooldown(true);
    setTimeout(() => setClickCooldown(false), 5000);

    // 5/10 (50%) chance: Random HTML Error Interruption
    if (Math.random() < 0.5) {
      const frag = HTML_FRAGMENTS[Math.floor(Math.random() * HTML_FRAGMENTS.length)];
      setHtmlError({ id: `INC-${Date.now().toString().slice(-4)}`, code: frag });
      setTimeout(() => setHtmlError(null), 3200);
      return;
    }

    // 6/10 (60%) chance: Random Website or Random Error Page
    if (Math.random() < 0.6) {
      if (Math.random() < 0.45) {
        const url = SAFE_EXTERNAL_SITES[Math.floor(Math.random() * SAFE_EXTERNAL_SITES.length)];
        const win = window.open(url, '_blank', 'noopener,noreferrer');
        if (!win) {
          const err = ERROR_PAGES[Math.floor(Math.random() * ERROR_PAGES.length)];
          setRouteErrorPage(err);
        }
      } else {
        const err = ERROR_PAGES[Math.floor(Math.random() * ERROR_PAGES.length)];
        setRouteErrorPage(err);
      }
    }
  };

  // Persist shared state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ products, orders, cart, wishlist, staff, stockLogs, profile })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [products, orders, cart, wishlist, staff, stockLogs, profile]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // Helper: Available Stock = Physical Stock - Reserved Stock
  const getAvailableStock = (product) => Math.max(0, product.physicalStock - product.reservedStock);

  // E-commerce Actions
  const addToCart = (productId, qty = 1) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const avail = getAvailableStock(prod);
    const existing = cart.find((c) => c.productId === productId);
    const currentQty = existing ? existing.qty : 0;
    if (currentQty + qty > avail) {
      showToast(`Only ${avail} available in warehouse (${prod.bin})`);
      return;
    }
    setCart((prev) =>
      existing
        ? prev.map((c) => (c.productId === productId ? { ...c, qty: c.qty + qty } : c))
        : [...prev, { productId, qty }]
    );
    showToast(`Added ${prod.name} to cart`);
    triggerQualifyingClick();
  };

  const updateCartQty = (productId, delta) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const avail = getAvailableStock(prod);
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.productId !== productId) return c;
          const next = c.qty + delta;
          if (next > avail) {
            showToast(`Max available stock reached (${avail})`);
            return c;
          }
          return { ...c, qty: next };
        })
        .filter((c) => c.qty > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const placeOrder = (customerInfo) => {
    if (cart.length === 0) return null;
    const orderItems = cart.map((c) => {
      const p = products.find((prod) => prod.id === c.productId);
      return { productId: p.id, name: p.name, qty: c.qty, price: p.price };
    });
    const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder = {
      id: `ORD-${Math.floor(9050 + Math.random() * 900)}`,
      customerName: customerInfo.name,
      email: customerInfo.email,
      address: customerInfo.address,
      items: orderItems,
      total,
      status: 'Pending',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Reserve stock in shared inventory
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = cart.find((c) => c.productId === p.id);
        return ordered ? { ...p, reservedStock: p.reservedStock + ordered.qty } : p;
      })
    );
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order ${newOrder.id} placed & synced to 3DLogistiX`);
    return newOrder;
  };

  // WMS Actions
  const adjustStock = (productId, type, qty, note = '') => {
    const amount = Number(qty);
    if (!amount || amount <= 0) return;
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    if (type === 'STOCK_OUT' && amount > getAvailableStock(prod)) {
      showToast(`Cannot remove ${amount}: only ${getAvailableStock(prod)} unreserved available`);
      return;
    }

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          physicalStock: type === 'STOCK_IN' ? p.physicalStock + amount : p.physicalStock - amount,
        };
      })
    );

    setStockLogs((prev) => [
      {
        id: `LOG-${Date.now().toString().slice(-4)}`,
        sku: prod.sku,
        type,
        qty: amount,
        note: note || (type === 'STOCK_IN' ? 'Manual Stock In' : 'Manual Stock Out'),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
    showToast(`${type === 'STOCK_IN' ? '+' : '-'}${amount} units updated for ${prod.sku}`);
  };

  const advanceOrderStatus = (orderId, nextStatus) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target || target.status === nextStatus) return;

    // Deduct physical & reserved stock when transitioning to Dispatched
    if (nextStatus === 'Dispatched' && target.status !== 'Dispatched' && target.status !== 'Delivered') {
      setProducts((prev) =>
        prev.map((p) => {
          const item = target.items.find((i) => i.productId === p.id);
          if (!item) return p;
          return {
            ...p,
            physicalStock: Math.max(0, p.physicalStock - item.qty),
            reservedStock: Math.max(0, p.reservedStock - item.qty),
          };
        })
      );
    }

    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    showToast(`Order ${orderId} -> ${nextStatus}`);
  };

  const toggleStaffStatus = (staffId) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === staffId ? { ...s, status: s.status === 'On Duty' ? 'Break' : 'On Duty' } : s
      )
    );
  };

  // INCURSION RANDOMIZER ENGINE
  const triggerIncursion = () => {
    if (cooldown || activeIncursion) return;

    const pool = INCURSION_EVENTS.filter((e) => e !== lastEventRef.current);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    lastEventRef.current = chosen;

    setCooldown(true);
    setActiveIncursion({ type: chosen, startedAt: Date.now() });

    if (chosen === 'NAVIGATION_GLITCH') {
      const prevUni = universe;
      setUniverse(prevUni === 'ecommerce' ? 'wms' : 'ecommerce');
      setTimeout(() => {
        setUniverse(prevUni);
        setActiveIncursion(null);
      }, 2800);
    } else if (chosen !== 'SYSTEM_CRASH') {
      const duration = chosen === 'PAGE_DISAPPEARANCE' ? 3200 : 3600;
      setTimeout(() => {
        setActiveIncursion(null);
      }, duration);
    }

    setTimeout(() => setCooldown(false), 4500);
  };

  const recoverFromCrash = () => setActiveIncursion(null);

  return (
    <MultiverseContext.Provider
      value={{
        universe,
        setUniverse,
        ecomPage,
        setEcomPage,
        wmsPage,
        setWmsPage,
        selectedProductId,
        setSelectedProductId,
        products,
        orders,
        cart,
        wishlist,
        suppliers,
        locations,
        staff,
        stockLogs,
        profile,
        setProfile,
        getAvailableStock,
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        placeOrder,
        adjustStock,
        advanceOrderStatus,
        toggleStaffStatus,
        activeIncursion,
        htmlError,
        routeErrorPage,
        setRouteErrorPage,
        cooldown,
        triggerIncursion,
        recoverFromCrash,
        toast,
      }}
    >
      {children}
    </MultiverseContext.Provider>
  );
}

export const useMultiverse = () => useContext(MultiverseContext);
