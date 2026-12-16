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

export default function LogistixWMS({ onTriggerChaos, onCrossToPitor, vanishedButtons }) {
  const isVanished = (id) => vanishedButtons.includes(id);

  return (
    <section
      id="wms-section"
      className="relative bg-[#f4f6f9] text-slate-900 border-t-4 border-pink-500"
      style={{ minHeight: '95vh' }}
    >
      {/* Black Corruption Spots */}
      <div className="black-spot" style={{ width: 54, height: 54, top: 130, left: '14%' }} />
      <div className="black-spot" style={{ width: 42, height: 42, bottom: 110, right: '22%' }} />
      <div className="black-spot" style={{ width: 70, height: 70, top: '48%', right: '8%' }} />

      <div className="flex min-h-screen">
        {/* Left Sidebar */}
        <aside className="w-60 bg-white border-r border-slate-200 flex flex-col justify-between p-4 shrink-0">
          <div>
            {/* Brand */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow">
                3D
              </div>
              <span className="font-bold text-slate-900 text-base">3DLogistiX</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border">
                3dlogistix.com
              </span>
            </div>

            {/* Sidebar Search */}
            <div className="relative mb-4">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Ask or Search..."
                readOnly
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50"
              />
            </div>

            {/* Nav Items */}
            <nav className="space-y-1 text-xs">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name}>
                    <button
                      onClick={item.name === 'Orders' ? onCrossToPitor : () => {}}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left ${
                        item.active
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'text-slate-600 hover:bg-slate-50'
                      } ${item.name === 'Orders' ? 'cursor-pointer' : 'cursor-default'}`}
                      title={item.name === 'Orders' ? 'Mixed Path -> Jumps to PITOR Store' : ''}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </button>
                    {item.children && (
                      <div className="ml-6 mt-1 space-y-1 border-l border-slate-200 pl-2.5">
                        {item.children.map((sub) => (
                          <button
                            key={sub.name}
                            onClick={sub.name === 'LogistiX Flow' ? onTriggerChaos : () => {}}
                            className={`w-full text-left py-1 px-2 rounded text-[11px] ${
                              sub.active
                                ? 'bg-blue-50 text-blue-600 font-semibold'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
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

          {/* Bottom Sidebar */}
          <div className="pt-4 border-t border-slate-200 space-y-1 text-xs text-slate-600">
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-slate-50 rounded cursor-default">
              <HelpCircle className="w-4 h-4" /> Help Center
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-slate-50 rounded cursor-default">
              <Headphones className="w-4 h-4" /> Support
            </button>
            <button
              onClick={onTriggerChaos}
              className="w-full flex items-center justify-between px-2.5 py-1.5 hover:bg-slate-50 rounded cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Bell className="w-4 h-4" /> Notifications
              </span>
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full">2</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-slate-50 rounded cursor-default">
              <Settings className="w-4 h-4" /> Settings
            </button>
          </div>
        </aside>

        {/* Main Dashboard Area */}
        <div className="flex-1 p-6 space-y-5 overflow-x-hidden">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-900">Warehouse Overview</h1>
              <span className="text-xs px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 font-medium">
                ES Sydney Warehouse ▾
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search Orders or Tasks"
                  readOnly
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white w-48"
                />
              </div>
              <button
                onClick={onTriggerChaos}
                className={`px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer ${
                  isVanished('wms-export') ? 'btn-vanished' : 'btn-visible'
                }`}
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button
                onClick={onCrossToPitor}
                className={`px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer ${
                  isVanished('wms-add') ? 'btn-vanished' : 'btn-visible'
                }`}
                title="Mixed Path -> Jumps to PITOR"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
              <button
                onClick={() => {}}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg flex items-center gap-1.5 cursor-default"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </button>
            </div>
          </div>

          {/* Date Filter */}
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Last 7 days
            </span>
            <span>compared to</span>
            <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md font-medium">
              Previous Period ▾
            </span>
            <span className="ml-auto exposed-html">
              {'<!-- <wms-sync status="COLLISION_DETECTED" /> -->'}
            </span>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((kpi) => (
              <div key={kpi.title} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-medium">{kpi.title}</span>
                  <MoreVertical className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
                <div className={`text-[11px] mt-1 ${kpi.positive ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {kpi.delta}
                </div>
              </div>
            ))}
          </div>

          {/* Warehouse Flows */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Warehouse Flows</h2>
                <p className="text-[11px] text-slate-400">Jan 1, 2025 - Jun 30, 2025</p>
              </div>
              <MoreVertical className="w-4 h-4 text-slate-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Dock-to-Stock Gauge */}
              <div className="lg:col-span-3 flex flex-col items-center justify-center border-r border-slate-100 pr-4">
                <p className="text-xs font-semibold text-slate-600 mb-3">Dock-to-Stock Time</p>
                <div className="w-36 h-20 rounded-t-full border-[12px] border-b-0 border-emerald-500 relative flex items-end justify-center pb-1">
                  <div className="text-center">
                    <div className="text-xl font-extrabold text-slate-900">17.3 m</div>
                    <div className="text-[11px] font-semibold text-emerald-600">Good</div>
                  </div>
                </div>
              </div>

              {/* 6 Accuracy Metrics */}
              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {flowMetrics.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50/70 border border-slate-100">
                      <div
                        className="w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 bg-white"
                        style={{ borderColor: m.color, color: m.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">{m.label}</p>
                        <p className="text-base font-bold text-slate-900">{m.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Storage Capacity */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Storage Capacity</h3>
                  <p className="text-[11px] text-slate-400">Currently</p>
                </div>
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </div>
              <div className="w-28 h-28 rounded-full border-[10px] border-blue-600 border-t-slate-200 flex items-center justify-center">
                <span className="text-xl font-extrabold text-slate-900">74%</span>
              </div>
              <div className="flex gap-4 text-[11px] text-slate-500 mt-3">
                <span>● Used</span>
                <span>○ Available</span>
              </div>
            </div>

            {/* Dead Stock */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Dead Stock</h3>
                  <p className="text-[11px] text-slate-400">Currently</p>
                </div>
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </div>
              <div className="w-28 h-28 rounded-full border-[10px] border-emerald-500 border-r-red-500 flex items-center justify-center">
                <span className="text-xl font-extrabold text-slate-900">6.8%</span>
              </div>
              <div className="flex gap-4 text-[11px] text-slate-500 mt-3">
                <span className="text-emerald-600">● Active</span>
                <span className="text-red-500">● Dead Stock</span>
              </div>
            </div>

            {/* Inventory Category */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Inventory Category</h3>
                  <p className="text-[11px] text-slate-400">Jan 1, 2025 - Jun 30, 2025</p>
                </div>
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-1.5 text-[11px] text-slate-600">
                <p>🟢 40% - Microcomponents & Integrated Circuits</p>
                <p>🟡 25% - Power Supplies & Voltage Converters</p>
                <p>🔵 14% - Sensors & Instrumentation Systems</p>
                <p>🟣 7% - Display Systems & LED/OLED Screens</p>
                <p className="exposed-html mt-2">{'<code>cat_overflow: true</code>'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
