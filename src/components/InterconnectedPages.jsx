import React from 'react';
import { X, ShoppingCart, PackageCheck, AlertCircle, ArrowLeftRight } from 'lucide-react';

export default function InterconnectedPages({
  activePage,
  onNavigate,
  onClose,
  onTriggerChaos,
  cartCount,
  onAddToCart,
}) {
  if (!activePage) return null;

  const isWmsPage = activePage.startsWith('wms-');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 45,
        background: 'rgba(5, 5, 7, 0.78)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          background: isWmsPage ? '#050507' : '#ffffff',
          color: isWmsPage ? '#3b82f6' : '#0f172a',
          border: `2px solid ${isWmsPage ? '#ef4444' : '#0b5ed7'}`,
          borderRadius: 14,
          padding: 24,
          boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            cursor: 'pointer',
            color: isWmsPage ? '#ef4444' : '#64748b',
          }}
        >
          <X size={20} />
        </button>

        {/* PITOR: SHOP PAGE */}
        {activePage === 'shop' && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#0b5ed7', letterSpacing: 1 }}>
              PITOR // LIVE STOREFRONT
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '6px 0 14px' }}>
              Featured Products (Cart: {cartCount})
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {[
                { name: 'Wireless Earbuds Pro', price: '$129', sku: 'BIN-A4' },
                { name: 'Smart Watch Series 7', price: '$249', sku: 'BIN-B2' },
                { name: 'Laptop Backpack', price: '$59', sku: 'ERR_404' },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 14,
                    background: '#f8fafc',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{item.name}</div>
                  <div style={{ color: '#0b5ed7', fontWeight: 700, margin: '4px 0' }}>{item.price}</div>
                  <div className="exposed-html" style={{ marginBottom: 10 }}>
                    {`<!-- wms:${item.sku} -->`}
                  </div>
                  <button
                    onClick={onAddToCart}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 6,
                      background: '#0b5ed7',
                      color: '#fff',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
              <button
                onClick={() => onNavigate('wms-orders')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 7,
                  background: '#050507',
                  color: '#ef4444',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <ArrowLeftRight size={14} /> Check Warehouse Stock (3DLogistiX)
              </button>
              <button
                onClick={onTriggerChaos}
                style={{
                  padding: '8px 14px',
                  borderRadius: 7,
                  border: '1px solid #cbd5e1',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

        {/* WMS: ORDERS / INVENTORY / FLOWS */}
        {isWmsPage && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ef4444', letterSpacing: 1 }}>
              3DLOGISTIX // {activePage.toUpperCase()}
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#3b82f6', margin: '6px 0 14px' }}>
              {activePage === 'wms-orders' && 'Live Order Fulfillment Queue'}
              {activePage === 'wms-inventory' && 'Warehouse Bin & Stock Sync'}
              {activePage === 'wms-flows' && 'LogistiX Flow & Dock-to-Stock'}
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                { id: 'ORD-9021', item: 'Wireless Earbuds Pro', status: 'PICKING', color: '#3b82f6' },
                { id: 'ORD-9022', item: 'Smart Watch Series 7', status: 'STOCKOUT_ERR', color: '#ef4444' },
                { id: 'ORD-9023', item: 'Laptop Backpack', status: 'PACKED', color: '#3b82f6' },
              ].map((row) => (
                <div
                  key={row.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: '#0b0d14',
                    border: '1px solid #1e293b',
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>{row.id}</span>
                  <span style={{ color: '#93c5fd' }}>{row.item}</span>
                  <span style={{ color: row.color, fontWeight: 700 }}>{row.status}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
              <button
                onClick={() => onNavigate('shop')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 7,
                  background: '#0b5ed7',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <ShoppingCart size={14} /> Jump to PITOR Storefront
              </button>
              <button
                onClick={onTriggerChaos}
                style={{
                  padding: '8px 14px',
                  borderRadius: 7,
                  border: '1px solid #ef4444',
                  color: '#ef4444',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <AlertCircle size={14} /> Force Sync
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
