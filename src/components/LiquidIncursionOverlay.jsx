import React, { useEffect, useRef, useState } from 'react';

export default function LiquidIncursionOverlay() {
  const [blobs, setBlobs] = useState([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();

    const animate = (now) => {
      const t = (now - startTime) / 1000;
      // 18-second organic incursion cycle: enter small -> expand & merge -> split & recede -> pause
      const cycle = t % 18;
      const envelope =
        cycle < 2
          ? 0
          : cycle < 8
          ? (cycle - 2) / 6 // expand
          : cycle < 13
          ? 1 // full organic flow
          : cycle < 17
          ? 1 - (cycle - 13) / 4 // recede & split
          : 0;

      const scale = Math.sin(envelope * Math.PI * 0.5);

      const nextBlobs = [
        // Main spreading ink mass
        {
          cx: 220 + Math.sin(t * 0.45) * 180 + Math.cos(t * 0.25) * 90,
          cy: 260 + Math.cos(t * 0.38) * 160 + Math.sin(t * 0.22) * 80,
          rx: Math.max(8, (180 + Math.sin(t * 0.9) * 55) * scale),
          ry: Math.max(8, (150 + Math.cos(t * 0.75) * 45) * scale),
          rot: t * 18,
        },
        // Secondary merging lobe
        {
          cx: 520 + Math.cos(t * 0.52) * 240,
          cy: 420 + Math.sin(t * 0.41) * 190,
          rx: Math.max(6, (155 + Math.cos(t * 1.1) * 45) * scale),
          ry: Math.max(6, (130 + Math.sin(t * 0.85) * 40) * scale),
          rot: -t * 14,
        },
        // Drifting satellite blob that splits & merges back
        {
          cx: 860 + Math.sin(t * 0.68 + 1.2) * 260,
          cy: 340 + Math.cos(t * 0.54 + 0.7) * 210,
          rx: Math.max(4, (110 + Math.sin(t * 1.3) * 38) * scale),
          ry: Math.max(4, (95 + Math.cos(t * 1.05) * 32) * scale),
          rot: t * 22,
        },
        // Smaller emerging droplet
        {
          cx: 1080 + Math.cos(t * 0.78) * 200,
          cy: 640 + Math.sin(t * 0.62) * 180,
          rx: Math.max(2, (72 + Math.sin(t * 1.6) * 28) * scale),
          ry: Math.max(2, (64 + Math.cos(t * 1.4) * 24) * scale),
          rot: -t * 25,
        },
        // Lower-left ink tendril
        {
          cx: 340 + Math.sin(t * 0.58 + 2.1) * 210,
          cy: 710 + Math.cos(t * 0.49 + 1.5) * 150,
          rx: Math.max(3, (95 + Math.cos(t * 1.2) * 35) * scale),
          ry: Math.max(3, (82 + Math.sin(t * 0.95) * 30) * scale),
          rot: t * 16,
        },
      ];

      setBlobs(nextBlobs);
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
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          {/* Gooey Metaball Liquid Filter + Subtle Thin White Outline */}
          <filter id="liquid-incursion-goo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -11"
              result="goo"
            />
            {/* Thin white outline around the merged liquid */}
            <feMorphology in="goo" operator="dilate" radius="1.6" result="dilated" />
            <feComposite in="dilated" in2="goo" operator="out" result="outline" />
            <feFlood floodColor="#ffffff" floodOpacity="0.45" result="whiteColor" />
            <feComposite in="whiteColor" in2="outline" operator="in" result="whiteOutline" />
            <feMerge>
              <feMergeNode in="goo" />
              <feMergeNode in="whiteOutline" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#liquid-incursion-goo)" fill="#040814">
          {blobs.map((b, i) => (
            <ellipse
              key={i}
              cx={b.cx}
              cy={b.cy}
              rx={b.rx}
              ry={b.ry}
              transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
