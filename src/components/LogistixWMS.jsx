import React from 'react';
import {
  Search,
  LayoutDashboard,
  Warehouse,
  Package,
  ClipboardList,
  CheckCircle2,
  Users,
  Truck,
  Wrench,
  BarChart3,
  HelpCircle,
  Headphones,
  Bell,
  Settings,
  Download,
  Plus,
  Edit3,
  Calendar,
  MoreVertical,
  ArrowDownToLine,
  RefreshCw,
  MapPin,
  ShoppingBasket,
  Box,
  ListChecks,
} from 'lucide-react';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  {
    name: 'Warehouse',
    icon: Warehouse,
    active: true,
    children: [
      { name: 'Warehouse Overview', active: true },
      { name: 'LogistiX Flow' },
      { name: 'Stock Replenishment' },
      { name: 'Re-warehouse' },
      { name: 'PrediX Slotting' },
    ],
  },
  { name: 'Inventory', icon: Package },
  { name: 'Orders', icon: ClipboardList },
  { name: 'Quality', icon: CheckCircle2 },
  { name: 'Rostering', icon: Users },
  { name: 'Suppliers / Vendors', icon: Truck },
  { name: 'Equipment', icon: Wrench },
  { name: 'Analytics', icon: BarChart3 },
];

const kpiCards = [
  { title: 'Inventory Value', value: '$5,320,000', delta: '+2.3% from last month', positive: true },
  { title: 'Order Fulfillment Rate', value: '96.5%', delta: '+6.5% vs last 6-month', positive: true },
  { title: 'Return Rate', value: '4.2%', delta: '+21.1% vs last 6-month', positive: false },
  { title: 'Stockout Rate', value: '3.4%', delta: '+2.4% vs last 6-month', positive: false },
];

const flowMetrics = [
  { label: 'Receiving Accuracy', value: '98.1%', color: '#10b981', icon: ArrowDownToLine },
  { label: 'Repackage Accuracy', value: '96.7%', color: '#10b981', icon: RefreshCw },
  { label: 'Put-Away Accuracy', value: '87.6%', color: '#ef4444', icon: MapPin },
  { label: 'Picking Accuracy', value: '92.8%', color: '#f59e0b', icon: ShoppingBasket },
  { label: 'Packing Accuracy', value: '97.8%', color: '#10b981', icon: Box },
  { label: 'Cycle Count Accuracy', value: '91.1%', color: '#eab308', icon: ListChecks },
];

export default function LogistixWMS({ onTriggerChaos, onCrossToPitor, onNavigate, vanishedButtons }) {
  const [wmsSearch, setWmsSearch] = React.useState('');
  const isVanished = (id) => vanishedButtons.includes(id);

  const handleWmsSearch = (e) => {
    e.preventDefault();
    if (wmsSearch.trim()) onNavigate('wms-orders');
  };

  return (
    <section id="wms-section" className="wms-wrapper">
      {/* Black Corruption Spots */}
      <div className="black-spot" style={{ width: 52, height: 52, top: 120, left: '16%' }} />
      <div className="black-spot" style={{ width: 44, height: 44, bottom: 95, right: '20%' }} />

      {/* Left Sidebar */}
      <aside className="wms-sidebar">
        <div>
          <div className="wms-brand">
            <div className="wms-brand-icon">3D</div>
            <span className="wms-brand-name">3DLogistiX</span>
          </div>

          <form className="wms-search" onSubmit={handleWmsSearch}>
            <Search size={13} color="#9ca3af" style={{ position: 'absolute', left: 10, top: 9 }} />
            <input
              type="text"
              placeholder="Ask or Search..."
              value={wmsSearch}
              onChange={(e) => setWmsSearch(e.target.value)}
            />
          </form>

          <nav>
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.name}>
                  <button
                    onClick={
                      item.name === 'Orders'
                        ? onCrossToPitor
                        : item.name === 'Inventory'
                        ? () => onNavigate('wms-inventory')
                        : onTriggerChaos
                    }
                    className={`wms-nav-btn ${item.active ? 'active' : ''}`}
                    style={{ cursor: 'pointer' }}
                    title={item.name === 'Orders' ? 'Mixed Path -> Jumps to PITOR Store' : ''}
                  >
                    <Icon size={15} />
                    <span>{item.name}</span>
                  </button>
                  {item.children && (
                    <div className="wms-subnav">
                      {item.children.map((sub) => (
                        <button
                          key={sub.name}
                          onClick={
                            sub.name === 'LogistiX Flow'
                              ? () => onNavigate('wms-flows')
                              : onTriggerChaos
                          }
                          className={`wms-subnav-btn ${sub.active ? 'active' : ''}`}
                          style={{ cursor: 'pointer' }}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid #1e293b', paddingTop: 10 }}>
          <button onClick={onTriggerChaos} className="wms-nav-btn" style={{ cursor: 'pointer' }}><HelpCircle size={15} /> Help Center</button>
          <button onClick={onTriggerChaos} className="wms-nav-btn" style={{ cursor: 'pointer' }}><Headphones size={15} /> Support</button>
          <button
            onClick={onTriggerChaos}
            className="wms-nav-btn"
            style={{ justifyContent: 'space-between', cursor: 'pointer' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Bell size={15} /> Notifications
            </span>
            <span style={{ background: '#ef4444', color: '#fff', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 99 }}>
              2
            </span>
          </button>
          <button onClick={onTriggerChaos} className="wms-nav-btn" style={{ cursor: 'pointer' }}><Settings size={15} /> Settings</button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="wms-main">
        {/* Top Bar */}
        <div className="wms-topbar">
          <div className="wms-title-group">
            <h1>Warehouse Overview</h1>
            <span className="wms-warehouse-pill">ES Sydney Warehouse ▾</span>
          </div>

          <div className="wms-toolbar">
            <div style={{ position: 'relative' }}>
              <Search size={13} color="#9ca3af" style={{ position: 'absolute', left: 10, top: 8 }} />
              <input
                type="text"
                placeholder="Search Orders or Tasks"
                readOnly
                style={{
                  padding: '6px 10px 6px 28px',
                  fontSize: 12,
                  borderRadius: 7,
                  border: '1px solid #e5e7eb',
                  background: '#fff',
                  width: 185,
                }}
              />
            </div>
            <button
              onClick={onTriggerChaos}
              className={`wms-btn ${isVanished('wms-export') ? 'btn-vanished' : 'btn-visible'}`}
              style={{ cursor: 'pointer' }}
            >
              <Download size={13} /> Export
            </button>
            <button
              onClick={onCrossToPitor}
              className={`wms-btn ${isVanished('wms-add') ? 'btn-vanished' : 'btn-visible'}`}
              style={{ cursor: 'pointer' }}
              title="Mixed Path -> Jumps to PITOR"
            >
              <Plus size={13} /> Add
            </button>
            <button onClick={onTriggerChaos} className="wms-btn" style={{ cursor: 'pointer' }}>
              <Edit3 size={13} /> Edit
            </button>
          </div>
        </div>

        {/* Date Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#4b5563', marginBottom: 14 }}>
          <span className="wms-btn"><Calendar size={13} /> Last 7 days</span>
          <span>compared to</span>
          <span className="wms-btn">Previous Period ▾</span>
          <span className="exposed-html" style={{ marginLeft: 'auto' }}>
            {'<!-- <wms-sync status="COLLISION_DETECTED" /> -->'}
          </span>
        </div>

        {/* KPI Cards */}
        <div className="wms-kpi-grid">
          {kpiCards.map((kpi) => (
            <div key={kpi.title} className="wms-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b7280' }}>
                <span>{kpi.title}</span>
                <MoreVertical size={14} color="#9ca3af" />
              </div>
              <div className="wms-kpi-val">{kpi.value}</div>
              <div style={{ fontSize: 11, color: kpi.positive ? '#059669' : '#d97706' }}>{kpi.delta}</div>
            </div>
          ))}
        </div>

        {/* Warehouse Flows */}
        <div className="wms-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>Warehouse Flows</div>
              <div style={{ fontSize: 11, color: '#9ca3af' }}>Jan 1, 2025 - Jun 30, 2025</div>
            </div>
            <MoreVertical size={15} color="#9ca3af" />
          </div>

          <div className="wms-flows-grid">
            {/* Semi-circle Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderRight: '1px solid #f1f5f9', paddingRight: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#4b5563', marginBottom: 10 }}>
                Dock-to-Stock Time
              </div>
              <svg width="150" height="85" viewBox="0 0 150 85">
                <path d="M 15 75 A 60 60 0 0 1 135 75" fill="none" stroke="#e5e7eb" strokeWidth="14" strokeLinecap="round" />
                <path d="M 15 75 A 60 60 0 0 1 112 28" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="round" />
                <text x="75" y="62" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">17.3 m</text>
                <text x="75" y="78" textAnchor="middle" fontSize="11" fontWeight="600" fill="#10b981">Good</text>
              </svg>
            </div>

            {/* 6 Accuracy Metrics */}
            <div className="wms-metrics-grid">
              {flowMetrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label} className="wms-metric-item">
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        border: `2.5px solid ${m.color}`,
                        color: m.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#fff',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: '#6b7280' }}>{m.label}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{m.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="wms-bottom-grid">
          {/* Storage Capacity */}
          <div className="wms-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>Storage Capacity</div>
                <div style={{ fontSize: 11, color: '#9ca3af' }}>Currently</div>
              </div>
              <MoreVertical size={14} color="#9ca3af" />
            </div>
            <svg width="110" height="110" viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="42" fill="none" stroke="#e5e7eb" strokeWidth="11" />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#2563eb"
                strokeWidth="11"
                strokeDasharray="195 264"
                transform="rotate(-90 55 55)"
                strokeLinecap="round"
              />
              <text x="55" y="61" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0f172a">74%</text>
            </svg>
            <div style={{ display: 'flex', gap: 14, fontSize: 11, color: '#6b7280', marginTop: 8 }}>
              <span>● Used</span>
              <span>○ Available</span>
            </div>
          </div>

          {/* Dead Stock */}
          <div className="wms-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>Dead Stock</div>
                <div style={{ fontSize: 11, color: '#9ca3af' }}>Currently</div>
              </div>
              <MoreVertical size={14} color="#9ca3af" />
            </div>
            <svg width="110" height="110" viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="42" fill="none" stroke="#10b981" strokeWidth="11" />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#ef4444"
                strokeWidth="11"
                strokeDasharray="18 264"
                transform="rotate(-90 55 55)"
              />
              <text x="55" y="61" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">6.8%</text>
            </svg>
            <div style={{ display: 'flex', gap: 14, fontSize: 11, color: '#6b7280', marginTop: 8 }}>
              <span style={{ color: '#10b981' }}>● Active</span>
              <span style={{ color: '#ef4444' }}>● Dead Stock</span>
            </div>
          </div>

          {/* Inventory Category */}
          <div className="wms-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>Inventory Category</div>
                <div style={{ fontSize: 11, color: '#9ca3af' }}>Jan 1, 2025 - Jun 30, 2025</div>
              </div>
              <MoreVertical size={14} color="#9ca3af" />
            </div>
            <div style={{ fontSize: 11.5, color: '#4b5563', lineHeight: 1.75 }}>
              <div><span style={{ color: '#10b981' }}>●</span> 40% - Microcomponents & Integrated Circuits</div>
              <div><span style={{ color: '#f59e0b' }}>●</span> 25% - Power Supplies & Voltage Converters</div>
              <div><span style={{ color: '#06b6d4' }}>●</span> 14% - Sensors & Instrumentation Systems</div>
              <div><span style={{ color: '#ec4899' }}>●</span> 7% - Display Systems & LED/OLED Screens</div>
              <div className="exposed-html" style={{ marginTop: 6 }}>{'<code>cat_overflow: true</code>'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
