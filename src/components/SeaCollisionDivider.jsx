import React from 'react';

export default function SeaCollisionDivider({ blobs = [], opacity = 1 }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 30,
        pointerEvents: 'none',
        opacity,
        transition: 'opacity 0.25s ease',
      }}
    >
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <linearGradient id="naturalFoam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="68%" stopColor="#ef4444" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f72585" stopOpacity="0.85" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {blobs.map((b, idx) => (
          <ellipse
            key={idx}
            cx={b.cx * 1440}
            cy={b.cy * 1000}
            rx={b.rx * 1440}
            ry={b.ry * 1000}
            fill="none"
            stroke="url(#naturalFoam)"
            strokeWidth="6"
            strokeDasharray="4 14"
            strokeLinecap="round"
            filter="url(#softGlow)"
          />
        ))}
      </svg>
    </div>
  );
}
