import React, { useEffect, useRef, useState } from 'react';
import { useMultiverse } from '../context/MultiverseContext';
import PitorApp from './ecommerce/PitorApp';
import WmsApp from './wms/WmsApp';

const PORTAL_MAP = {
  home: { u: 'ecommerce', p: 'catalog' },
  catalog: { u: 'wms', p: 'inventory' },
  cart: { u: 'wms', p: 'orders' },
  orders: { u: 'wms', p: 'analytics' },
  'wms-dashboard': { u: 'ecommerce', p: 'home' },
  'wms-inventory': { u: 'wms', p: 'dashboard' },
  'wms-orders': { u: 'ecommerce', p: 'cart' },
  'wms-analytics': { u: 'ecommerce', p: 'orders' },
};

export default function LiquidIncursionOverlay() {
  const { universe, ecomPage, wmsPage, htmlError } = useMultiverse();
  const [shapes, setShapes] = useState([]);
  const rafRef = useRef(null);

  const currentKey = universe === 'ecommerce' ? ecomPage : `wms-${wmsPage}`;
  const target = PORTAL_MAP[currentKey] || { u: 'ecommerce', p: 'catalog' };

  useEffect(() => {
    const startTime = performance.now();

    const animate = (now) => {
      const t = (now - startTime) / 1000;
      const cycle = t % 16;
      const extremeSurge =
        cycle > 9 && cycle < 13.5
          ? Math.sin(((cycle - 9) / 4.5) * Math.PI)
          : 0;

      setShapes([
        {
          cx: 260 + Math.sin(t * 0.41) * 280,
          cy: 220 + Math.cos(t * 0.34) * 200,
          rx: 210 + Math.sin(t * 0.8) * 70 + extremeSurge * 620,
          ry: 160 + Math.cos(t * 0.65) * 55 + extremeSurge * 460,
          rot: t * 14,
        },
        {
          cx: 760 + Math.cos(t * 0.37) * 300,
          cy: 420 + Math.sin(t * 0.45) * 220,
          rx: 260 + Math.cos(t * 0.9) * 70 + extremeSurge * 340,
          ry: 84 + Math.sin(t * 1.1) * 28 + extremeSurge * 220,
          rot: -24 + Math.sin(t * 0.5) * 28,
        },
        {
          cx: 1080 + Math.sin(t * 0.52 + 1.1) * 240,
          cy: 580 + Math.cos(t * 0.44) * 200,
          rx: 195 + Math.sin(t * 1.05) * 55 + extremeSurge * 280,
          ry: 150 + Math.cos(t * 0.85) * 48 + extremeSurge * 240,
          rot: t * 19,
        },
        {
          cx: 420 + Math.sin(t * 0.78 + 2.0) * 300,
          cy: 660 + Math.cos(t * 0.62) * 180,
          rx: 46 + Math.sin(t * 1.5) * 18,
          ry: 28 + Math.cos(t * 1.3) * 12,
          rot: t * 32,
        },
        {
          cx: 940 + Math.cos(t * 0.85) * 260,
          cy: 180 + Math.sin(t * 0.7) * 140,
          rx: 36 + Math.cos(t * 1.7) * 14,
          ry: 24 + Math.sin(t * 1.4) * 10,
          rot: -t * 28,
        },
        {
          cx: 180 + Math.sin(t * 0.92) * 150,
          cy: 580 + Math.cos(t * 0.75) * 160,
          rx: 26 + Math.sin(t * 1.9) * 10,
          ry: 18 + Math.cos(t * 1.6) * 8,
          rot: t * 40,
        },
      ]);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 35,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id="gooey-splatter-fluid" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -11"
              result="goo"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="goo"
              in2="noise"
              scale="50"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <mask id="fluid-portal-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
            <rect x="0" y="0" width="1440" height="900" fill="black" />
            <g filter="url(#gooey-splatter-fluid)" fill="white">
              {shapes.map((s, i) => (
                <ellipse
                  key={`mask-${i}`}
                  cx={s.cx}
                  cy={s.cy}
                  rx={s.rx}
                  ry={s.ry}
                  transform={`rotate(${s.rot} ${s.cx} ${s.cy})`}
                />
              ))}
            </g>
          </mask>
        </defs>
      </svg>

      {/* Exact same PitorApp / WmsApp page rendered inside the dark fluctuating fluid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          paddingTop: 54,
          background: '#050811',
          mask: 'url(#fluid-portal-mask)',
          WebkitMask: 'url(#fluid-portal-mask)',
          overflow: 'hidden',
        }}
      >
        <div style={{ filter: 'invert(0.92) hue-rotate(180deg)', opacity: 0.92 }}>
          {target.u === 'ecommerce' ? (
            <PitorApp overridePage={target.p} />
          ) : (
            <WmsApp overridePage={target.p} />
          )}
        </div>
      </div>

      {/* HTML Error Code emerging directly inside the fluctuating dark fluid */}
      {htmlError && shapes[0] && (
        <div
          style={{
            position: 'absolute',
            left: `${(shapes[0].cx / 1440) * 100}%`,
            top: `${(shapes[0].cy / 900) * 100}%`,
            transform: 'translate(-50%, -50%)',
            maxWidth: 360,
            color: '#93c5fd',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11.5,
            lineHeight: 1.45,
            textShadow: '0 0 8px rgba(239,68,68,0.65)',
            pointerEvents: 'none',
          }}
          className="glitch-active"
        >
          <div style={{ color: '#ef4444', fontWeight: 700, marginBottom: 4 }}>
            // {htmlError.id}
          </div>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{htmlError.code}</pre>
        </div>
      )}
    </div>
  );
}
