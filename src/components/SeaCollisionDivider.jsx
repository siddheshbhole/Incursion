import React, { useEffect, useState } from 'react';

export default function SeaCollisionDivider() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Flowing offset that moves upward/downward as user scrolls
  const flowOffset = Math.sin(scrollY * 0.015) * 18;
  const horizontalShift = (scrollY * 0.6) % 240;

  return (
    <div className="relative w-full h-36 overflow-hidden select-none z-30 bg-slate-950">
      {/* Left/Top Ocean: PITOR Cyan-Teal Sea */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(125deg, #06b6d4 0%, #0284c7 48%, transparent 52%)',
          transform: `translateY(${flowOffset * 0.4}px)`,
          transition: 'transform 0.08s linear',
        }}
      />

      {/* Right/Bottom Ocean: 3DLogistiX Deep Indigo-Magenta Sea */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(125deg, transparent 48%, #1e1b4b 52%, #312e81 100%)',
          transform: `translateY(${-flowOffset * 0.4}px)`,
          transition: 'transform 0.08s linear',
        }}
      />

      {/* Flowing Neon Wave SVG along the collision seam */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translateY(${flowOffset}px)`,
          transition: 'transform 0.06s linear',
        }}
      >
        <defs>
          <linearGradient id="neonSeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f5d4" />
            <stop offset="33%" stopColor="#4361ee" />
            <stop offset="66%" stopColor="#f72585" />
            <stop offset="100%" stopColor="#b5e48c" />
          </linearGradient>
        </defs>
        <path
          d={`M0,60 Q ${180 + (horizontalShift % 80)},20 360,60 T 720,60 T 1080,60 T 1440,60`}
          fill="none"
          stroke="url(#neonSeam)"
          strokeWidth="6"
          style={{ filter: 'drop-shadow(0 0 10px #00f5d4) drop-shadow(0 0 18px #f72585)' }}
        />
        <path
          d={`M0,72 Q ${240 - (horizontalShift % 60)},105 480,72 T 960,72 T 1440,72`}
          fill="none"
          stroke="#00f5d4"
          strokeWidth="2.5"
          strokeDasharray="10 8"
          opacity="0.85"
        />
      </svg>

      {/* Center Collision Badge */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="px-5 py-2 rounded-full bg-slate-950/85 border border-cyan-400/60 shadow-[0_0_25px_rgba(0,245,212,0.45)] backdrop-blur-md flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest text-transparent bg-clip-text neon-seam-gradient">
            MULTIVERSE MERGE // PITOR ✕ 3DLOGISTIX COLLISION SEAM
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
        </div>
      </div>
    </div>
  );
}
