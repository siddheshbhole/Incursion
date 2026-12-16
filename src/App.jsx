import React from 'react';
import { MultiverseProvider, useMultiverse } from './context/MultiverseContext';
import PitorApp from './components/ecommerce/PitorApp';
import WmsApp from './components/wms/WmsApp';
import IncursionEffects from './components/IncursionEffects';
import LiquidIncursionOverlay from './components/LiquidIncursionOverlay';

function UnifiedMergedShell() {
  const {
    universe,
    setUniverse,
    ecomPage,
    setEcomPage,
    wmsPage,
    setWmsPage,
    cart,
    orders,
    activeIncursion,
  } = useMultiverse();

  const isVisualCorrupt = activeIncursion?.type === 'VISUAL_CORRUPTION';
  const isCollapse = activeIncursion?.type === 'INTERFACE_COLLAPSE';
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <div
      className={`app-root ${isVisualCorrupt ? 'glitch-active' : ''} ${
        isCollapse ? 'interface-collapse' : ''
      }`}
    >
      {/* Unified Mixed Navigation (Shopping + Warehouse coexisting) */}
      <header className="multiverse-topbar">
        <div className="multiverse-brand">
          <span className="brand-dot" />
          <strong>PITOR × 3DLOGISTIX</strong>
        </div>

        <nav style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {[
            { label: 'Storefront', u: 'ecommerce', p: 'home' },
            { label: 'Catalog', u: 'ecommerce', p: 'catalog' },
            { label: `Cart (${cartCount})`, u: 'ecommerce', p: 'cart' },
            { label: `Orders (${orders.length})`, u: 'ecommerce', p: 'orders' },
            { label: 'WMS Overview', u: 'wms', p: 'dashboard' },
            { label: 'Inventory & Stock', u: 'wms', p: 'inventory' },
            { label: 'Fulfilment', u: 'wms', p: 'orders' },
            { label: 'Analytics', u: 'wms', p: 'analytics' },
          ].map((nav) => {
            const isActive =
              universe === nav.u && (nav.u === 'ecommerce' ? ecomPage === nav.p : wmsPage === nav.p);
            return (
              <button
                key={nav.label}
                onClick={() => {
                  setUniverse(nav.u);
                  if (nav.u === 'ecommerce') setEcomPage(nav.p);
                  else setWmsPage(nav.p);
                }}
                className={`uni-btn ${isActive ? (nav.u === 'ecommerce' ? 'active-ecom' : 'active-wms') : ''}`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="multiverse-main">
        {universe === 'ecommerce' ? <PitorApp /> : <WmsApp />}
      </main>

      <LiquidIncursionOverlay />
      <IncursionEffects />
    </div>
  );
}

export default function App() {
  return (
    <MultiverseProvider>
      <UnifiedMergedShell />
    </MultiverseProvider>
  );
}
