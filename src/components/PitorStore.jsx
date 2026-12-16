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
  { name: 'Electronics', emoji: '📱', bg: '#eff6ff' },
  { name: 'Fashion', emoji: '🧥', bg: '#fff7ed' },
  { name: 'Home & Living', emoji: '🛋️', bg: '#f1f5f9' },
  { name: 'Beauty', emoji: '🧴', bg: '#fdf2f8' },
  { name: 'Sports', emoji: '👟', bg: '#f0fdf4' },
  { name: 'Toys & Games', emoji: '🧸', bg: '#fefce8' },
  { name: 'Automotive', emoji: '🛞', bg: '#f8fafc' },
  { name: 'Books', emoji: '📚', bg: '#eef2ff' },
];

const bestSellers = [
  {
    name: 'Wireless Earbuds Pro',
    price: '$129.00',
    emoji: '🎧',
    exposedHtml: '<span class="sku">SKU-8821</span> <!-- bin_A4 -->',
  },
  {
    name: 'Smart Watch Series 7',
    price: '$249.00',
    emoji: '⌚',
    normalDesc: 'AMOLED display, 7-day battery',
  },
  {
    name: 'Laptop Backpack',
    price: '$59.00',
    emoji: '🎒',
    exposedHtml: '<div data-wms="stock:0">ERR_SYNC</div>',
  },
  {
    name: 'Running Shoes',
    price: '$89.00',
    emoji: '👟',
    normalDesc: 'Lightweight breathable mesh',
  },
  {
    name: 'Digital Camera 4K',
    price: '$549.00',
    emoji: '📷',
    normalDesc: '24MP sensor, optical zoom',
  },
];

export default function PitorStore({ onTriggerChaos, onCrossToWMS, vanishedButtons }) {
  const isVanished = (id) => vanishedButtons.includes(id);

  return (
    <section
      id="pitor-section"
      className="relative bg-white text-slate-900 border-b-4 border-cyan-400"
      style={{ minHeight: '95vh' }}
    >
      {/* Black Corruption Spots */}
      <div className="black-spot" style={{ width: 46, height: 46, top: 88, right: '18%' }} />
      <div className="black-spot" style={{ width: 64, height: 64, bottom: 90, left: '26%' }} />
      <div className="black-spot" style={{ width: 32, height: 32, top: '52%', right: '6%' }} />

      {/* Top Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
              P
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-blue-600">PITOR</span>
            <span className="ml-2 text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
              pitor.store
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full pl-4 pr-10 py-2.5 rounded-full border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:border-blue-500"
              readOnly
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5 text-sm font-medium text-slate-700">
            <button
              onClick={() => {}}
              className="flex flex-col items-center hover:text-blue-600 cursor-default"
              title="Static button"
            >
              <User className="w-5 h-5" />
              <span className="text-xs mt-0.5">Account</span>
            </button>
            <button
              onClick={onTriggerChaos}
              className={`flex flex-col items-center hover:text-blue-600 cursor-pointer ${
                isVanished('pitor-wishlist') ? 'btn-vanished' : 'btn-visible'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="text-xs mt-0.5">Wishlist</span>
            </button>
            <button
              onClick={onCrossToWMS}
              className="relative flex flex-col items-center hover:text-blue-600 cursor-pointer"
              title="Mixed path -> redirects to 3DLogistiX"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-2 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
              <span className="text-xs mt-0.5">Cart</span>
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-6 border-t border-slate-100 text-sm">
          <button
            onClick={() => {}}
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold flex items-center gap-2 shadow-sm cursor-default"
          >
            <Menu className="w-4 h-4" />
            Browse Categories
          </button>

          <nav className="flex items-center gap-6 font-medium text-slate-600 overflow-x-auto">
            <button className="text-blue-600 border-b-2 border-blue-600 pb-1 cursor-default">Home</button>
            <button onClick={onTriggerChaos} className="hover:text-blue-600 cursor-pointer">
              Shop
            </button>
            <button
              onClick={onTriggerChaos}
              className={`hover:text-blue-600 cursor-pointer ${
                isVanished('pitor-deals') ? 'btn-vanished' : 'btn-visible'
              }`}
            >
              Deals
            </button>
            <button className="hover:text-blue-600 cursor-default">New Arrivals</button>
            <button className="hover:text-blue-600 cursor-default">Best Sellers</button>
            <button
              onClick={onCrossToWMS}
              className="hover:text-pink-600 text-slate-700 font-semibold cursor-pointer"
              title="Mixed Path: Jumps to Warehouse Orders"
            >
              Track Order
            </button>
            <button className="hover:text-blue-600 cursor-default">Contact Us</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-12 gap-6">
        {/* Left Sidebar Categories */}
        <aside className="col-span-12 md:col-span-3 bg-white border border-slate-200 rounded-xl p-3 shadow-sm h-fit">
          <ul className="space-y-1">
            {categoriesSidebar.map((cat) => {
              const Icon = cat.icon;
              return (
                <li key={cat.name}>
                  <button
                    onClick={() => {}}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 cursor-default text-left"
                  >
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{cat.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 pt-3 border-t border-slate-100">
            <button
              onClick={onTriggerChaos}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 cursor-pointer"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* Right Main Area */}
        <div className="col-span-12 md:col-span-9 space-y-6">
          {/* Hero Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-slate-100 via-blue-50 to-indigo-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="max-w-md space-y-3 z-10">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                WELCOME TO PITOR
              </span>
              <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
                Discover. Shop. Enjoy.
              </h1>
              <p className="text-slate-600 text-sm leading-relaxed">
                Find the best products at the best prices. Fast delivery. Easy returns.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={onTriggerChaos}
                  className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow cursor-pointer ${
                    isVanished('pitor-shop-now') ? 'btn-vanished' : 'btn-visible'
                  }`}
                >
                  Shop Now
                </button>
                <span className="exposed-html">
                  {'<button onclick="wms_sync()">ERR_409</button>'}
                </span>
              </div>
            </div>

            {/* Product Showcase Visual */}
            <div className="flex items-center gap-4 text-6xl select-none bg-white/70 backdrop-blur px-6 py-5 rounded-2xl border border-white shadow-inner">
              <span title="Headphones">🎧</span>
              <span title="Smartwatch">⌚</span>
              <span title="Smartphone">📱</span>
              <span title="Plant">🪴</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Free Shipping</p>
                <p className="text-xs text-slate-500">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Secure Payments</p>
                <p className="text-xs text-slate-500">100% protected</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Easy Returns</p>
                <p className="text-xs text-slate-500">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Headphones className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-800">24/7 Support</p>
                <p className="text-xs text-slate-500">Always here to help</p>
              </div>
            </div>
          </div>

          {/* Shop by Category */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-900">Shop by Category</h2>
              <button
                onClick={onCrossToWMS}
                className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:underline cursor-pointer"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {shopByCategory.map((item) => (
                <div
                  key={item.name}
                  className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center text-center hover:shadow-sm transition cursor-default"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-2"
                    style={{ backgroundColor: item.bg }}
                  >
                    {item.emoji}
                  </div>
                  <span className="text-xs font-medium text-slate-700">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Best Sellers */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-900">Best Sellers</h2>
              <button onClick={onTriggerChaos} className="text-sm text-blue-600 font-medium cursor-pointer">
                View All
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {bestSellers.map((prod) => (
                <div
                  key={prod.name}
                  className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div className="h-24 bg-slate-50 rounded-lg flex items-center justify-center text-4xl mb-2">
                    {prod.emoji}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 truncate">{prod.name}</h3>
                    <p className="text-sm font-bold text-blue-600 mt-0.5">{prod.price}</p>
                    {prod.exposedHtml ? (
                      <div className="mt-1.5 exposed-html text-[10px]">{prod.exposedHtml}</div>
                    ) : (
                      <p className="text-[11px] text-slate-500 mt-1">{prod.normalDesc}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
