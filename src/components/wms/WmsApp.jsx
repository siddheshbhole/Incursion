import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Truck,
  MapPin,
  BarChart3,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';
import { useMultiverse } from '../../context/MultiverseContext';

export default function WmsApp({ overridePage } = {}) {
  const {
    wmsPage: ctxWmsPage,
    setWmsPage,
    setUniverse,
    setEcomPage,
    products,
    orders,
    cart,
    suppliers,
    locations,
    staff,
    stockLogs,
    getAvailableStock,
    adjustStock,
    advanceOrderStatus,
    toggleStaffStatus,
    activeIncursion,
  } = useMultiverse();

  const wmsPage = overridePage || ctxWmsPage;

  const [invSearch, setInvSearch] = useState('');
  const [stockForm, setStockForm] = useState({
    productId: products[0]?.id || 'prod-1',
    type: 'STOCK_IN',
    qty: 5,
    note: '',
  });

  const isDataDistorted = activeIncursion?.type === 'DATA_DISTORTION';
  const totalValue = products.reduce((s, p) => s + p.physicalStock * p.price, 0);
  const lowStockItems = products.filter((p) => getAvailableStock(p) <= 5);
  const pendingOrders = orders.filter((o) => o.status !== 'Delivered');

  const handleStockSubmit = (e) => {
    e.preventDefault();
    adjustStock(stockForm.productId, stockForm.type, stockForm.qty, stockForm.note);
    setStockForm((prev) => ({ ...prev, note: '' }));
  };

  return (
    <div className="wms-shell">
      {/* Left Industrial Sidebar */}
      <aside className="wms-aside">
        <div className="wms-aside-header">
          <span className="wms-badge">WMS // 3DLOGISTIX</span>
          <span className="wms-facility">SYD-01</span>
        </div>

        <nav className="wms-aside-nav">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'inventory', label: 'Inventory & Stock', icon: Package },
            { id: 'orders', label: `Fulfilment (${pendingOrders.length})`, icon: ClipboardList },
            { id: 'suppliers', label: 'Suppliers', icon: Truck },
            { id: 'locations', label: 'Locations', icon: MapPin },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'staff', label: 'Staff', icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setWmsPage(item.id)}
                className={`wms-aside-btn ${wmsPage === item.id ? 'active' : ''}`}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Colliding E-commerce Route */}
          <button
            onClick={() => {
              setUniverse('ecommerce');
              setEcomPage('catalog');
            }}
            className="collision-link"
            style={{ marginTop: 12, textAlign: 'left' }}
          >
            [PITOR://Storefront]
          </button>
        </nav>
      </aside>

      {/* Main WMS Workspace */}
      <div className="wms-workspace">
        {/* DASHBOARD */}
        {wmsPage === 'dashboard' && (
          <div>
            <div className="wms-head">
              <div>
                <div className="eyebrow">UNIVERSE B // WAREHOUSE OPERATIONS</div>
                <h2>Warehouse Overview</h2>
              </div>
              <button onClick={() => setWmsPage('inventory')} className="btn-primary-sm">
                + Stock In / Out
              </button>
            </div>

            <div className="wms-kpi-row">
              <div className="wms-kpi-box">
                <span>Inventory Value</span>
                <strong>${isDataDistorted ? '0.00' : totalValue.toLocaleString()}</strong>
              </div>
              <div className="wms-kpi-box">
                <span>Active Fulfilment</span>
                <strong>{pendingOrders.length} orders</strong>
              </div>
              <div className="wms-kpi-box">
                <span>Low-Stock Alerts</span>
                <strong style={{ color: '#dc2626' }}>{lowStockItems.length} SKUs</strong>
              </div>
              {/* Colliding PITOR Cart Telemetry */}
              <div className="wms-kpi-box collision-box">
                <span>PITOR Carts (Leak)</span>
                <strong>{cart.reduce((s, c) => s + c.qty, 0)} items</strong>
              </div>
            </div>

            <div className="wms-split-grid">
              <div className="wms-panel">
                <h3>Low-Stock Alerts (Available ≤ 5)</h3>
                {lowStockItems.length === 0 ? (
                  <p style={{ fontSize: 13, color: '#64748b' }}>All SKUs healthy.</p>
                ) : (
                  <div className="wms-list">
                    {lowStockItems.map((p) => (
                      <div key={p.id} className="wms-list-row">
                        <div>
                          <strong>{p.name}</strong>
                          <div className="mono-sub">{p.sku} · Bin {p.bin}</div>
                        </div>
                        <span className="alert-pill">{getAvailableStock(p)} avail</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="wms-panel">
                <h3>Recent Stock Movements</h3>
                <div className="wms-list">
                  {stockLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="wms-list-row">
                      <div>
                        <strong>{log.sku}</strong>
                        <div className="mono-sub">{log.note} · {log.time}</div>
                      </div>
                      <span className={log.type === 'STOCK_IN' ? 'in-pill' : 'out-pill'}>
                        {log.type === 'STOCK_IN' ? '+' : '-'}{log.qty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INVENTORY & STOCK IN/OUT */}
        {wmsPage === 'inventory' && (
          <div>
            <div className="wms-head">
              <h2>Inventory &amp; Stock Control</h2>
              <input
                type="text"
                placeholder="Filter by SKU or product..."
                value={invSearch}
                onChange={(e) => setInvSearch(e.target.value)}
                className="wms-input"
              />
            </div>

            <form onSubmit={handleStockSubmit} className="stock-action-bar">
              <select
                value={stockForm.productId}
                onChange={(e) => setStockForm({ ...stockForm, productId: e.target.value })}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.sku} — {p.name}
                  </option>
                ))}
              </select>
              <select
                value={stockForm.type}
                onChange={(e) => setStockForm({ ...stockForm, type: e.target.value })}
              >
                <option value="STOCK_IN">Stock In (+)</option>
                <option value="STOCK_OUT">Stock Out (-)</option>
              </select>
              <input
                type="number"
                min="1"
                value={stockForm.qty}
                onChange={(e) => setStockForm({ ...stockForm, qty: e.target.value })}
                style={{ width: 80 }}
              />
              <input
                type="text"
                placeholder="Reason / PO #"
                value={stockForm.note}
                onChange={(e) => setStockForm({ ...stockForm, note: e.target.value })}
              />
              <button type="submit" className="btn-primary-sm">
                {stockForm.type === 'STOCK_IN' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                Apply
              </button>
            </form>

            <table className="wms-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Bin</th>
                  <th>Physical</th>
                  <th>Reserved</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {products
                  .filter(
                    (p) =>
                      p.name.toLowerCase().includes(invSearch.toLowerCase()) ||
                      p.sku.toLowerCase().includes(invSearch.toLowerCase())
                  )
                  .map((p) => (
                    <tr key={p.id}>
                      <td className="mono">{p.sku}</td>
                      <td>{p.name}</td>
                      <td className="mono">{p.bin}</td>
                      <td>{p.physicalStock}</td>
                      <td>{p.reservedStock}</td>
                      <td>
                        <strong style={{ color: getAvailableStock(p) <= 5 ? '#dc2626' : '#0f172a' }}>
                          {getAvailableStock(p)}
                        </strong>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ORDER FULFILMENT */}
        {wmsPage === 'orders' && (
          <div>
            <div className="wms-head">
              <h2>Order Fulfilment, Picking &amp; Dispatch</h2>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {orders.map((ord) => (
                <div key={ord.id} className="wms-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <strong className="mono">{ord.id}</strong>
                      <span className="status-badge">{ord.status}</span>
                    </div>
                    <div style={{ fontSize: 13, color: '#334155', marginTop: 4 }}>
                      {ord.customerName} · {ord.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {['Picking', 'Packed', 'Dispatched', 'Delivered'].map((st) => (
                      <button
                        key={st}
                        onClick={() => advanceOrderStatus(ord.id, st)}
                        disabled={ord.status === st}
                        className={`btn-secondary-sm ${ord.status === st ? 'active-step' : ''}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUPPLIERS */}
        {wmsPage === 'suppliers' && (
          <div>
            <div className="wms-head"><h2>Supplier Management</h2></div>
            <table className="wms-table">
              <thead>
                <tr><th>ID</th><th>Supplier</th><th>Lead Time</th><th>Reliability</th><th>Status</th></tr>
              </thead>
              <tbody>
                {suppliers.map((s) => (
                  <tr key={s.id}>
                    <td className="mono">{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.leadTime}</td>
                    <td>{s.reliability}</td>
                    <td><span className={s.status === 'Delayed' ? 'out-pill' : 'in-pill'}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* LOCATIONS */}
        {wmsPage === 'locations' && (
          <div>
            <div className="wms-head"><h2>Warehouse Locations</h2></div>
            <div className="wms-kpi-row">
              {locations.map((loc) => (
                <div key={loc.zone} className="wms-kpi-box">
                  <span>{loc.zone}</span>
                  <strong>{loc.occupied}/{loc.bins} bins</strong>
                  <div className="mono-sub">Temp: {loc.temp}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {wmsPage === 'analytics' && (
          <div>
            <div className="wms-head"><h2>Analytics &amp; Reports</h2></div>
            <div className="wms-split-grid">
              <div className="wms-panel">
                <h3>Fulfilment Accuracy</h3>
                <p style={{ fontSize: 32, fontWeight: 700, margin: '8px 0' }}>97.4%</p>
                <p className="mono-sub">Dock-to-Stock Avg: 16.8 mins</p>
              </div>
              <div className="wms-panel">
                <h3>Total Units Shipped / Reserved</h3>
                <p style={{ fontSize: 32, fontWeight: 700, margin: '8px 0' }}>
                  {orders.filter((o) => o.status === 'Dispatched' || o.status === 'Delivered').length} dispatched
                </p>
                <p className="mono-sub">Live sync with PITOR.store</p>
              </div>
            </div>
          </div>
        )}

        {/* STAFF */}
        {wmsPage === 'staff' && (
          <div>
            <div className="wms-head"><h2>Staff Management</h2></div>
            <table className="wms-table">
              <thead>
                <tr><th>ID</th><th>Name</th><th>Role</th><th>Zone</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {staff.map((st) => (
                  <tr key={st.id}>
                    <td className="mono">{st.id}</td>
                    <td>{st.name}</td>
                    <td>{st.role}</td>
                    <td>{st.zone}</td>
                    <td><span className={st.status === 'On Duty' ? 'in-pill' : 'out-pill'}>{st.status}</span></td>
                    <td>
                      <button onClick={() => toggleStaffStatus(st.id)} className="btn-secondary-sm">
                        Toggle Shift
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
