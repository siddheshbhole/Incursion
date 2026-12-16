import React from 'react';
import { Zap, AlertOctagon, RefreshCw, Terminal } from 'lucide-react';
import { useMultiverse } from '../context/MultiverseContext';

export default function IncursionEffects() {
  const {
    activeIncursion,
    htmlError,
    routeErrorPage,
    setRouteErrorPage,
    cooldown,
    triggerIncursion,
    recoverFromCrash,
    toast,
  } = useMultiverse();

  return (
    <>
      {/* Toast Feedback */}
      {toast && <div className="multiverse-toast">{toast}</div>}

      {/* 60% INTERNAL ERROR PAGE INTERRUPTION */}
      {routeErrorPage && (
        <div className="crash-overlay">
          <div className="crash-card">
            <AlertOctagon size={38} color="#dc2626" />
            <div className="mono" style={{ fontSize: 12, color: '#64748b' }}>
              HTTP {routeErrorPage.code}
            </div>
            <h2>{routeErrorPage.title}</h2>
            <p style={{ fontSize: 13.5, color: '#475569' }}>{routeErrorPage.msg}</p>
            <button onClick={() => setRouteErrorPage(null)} className="btn-primary">
              Return to Application
            </button>
          </div>
        </div>
      )}

      {/* PAGE DISAPPEARANCE / RANDOM REFRESH OVERLAY */}
      {(activeIncursion?.type === 'PAGE_DISAPPEARANCE' ||
        activeIncursion?.type === 'RANDOM_REFRESH') && (
        <div className="incursion-veil">
          <RefreshCw size={32} className="spin-icon" />
          <div className="mono" style={{ marginTop: 12, fontSize: 13 }}>
            {activeIncursion.type === 'RANDOM_REFRESH'
              ? 'UNEXPECTED_STATE_REFRESH // PRESERVING INVENTORY...'
              : 'wait a sec to load'}
          </div>
        </div>
      )}

      {/* SYSTEM CRASH SIMULATION */}
      {activeIncursion?.type === 'SYSTEM_CRASH' && (
        <div className="crash-overlay">
          <div className="crash-card">
            <AlertOctagon size={40} color="#dc2626" />
            <h2>KERNEL_COLLISION_PANIC (0x504954)</h2>
            <p>
              PITOR.store checkout thread collided with 3DLogistiX Bin-Sync daemon. All local
              inventory and order records remain intact.
            </p>
            <button onClick={recoverFromCrash} className="btn-primary">
              Recover System &amp; Restore State
            </button>
          </div>
        </div>
      )}
    </>
  );
}
