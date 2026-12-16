import React, { useEffect, useState } from 'react';
import PitorStore from './components/PitorStore';
import LogistixWMS from './components/LogistixWMS';
import ChaosOverlay from './components/ChaosOverlay';
import InterconnectedPages from './components/InterconnectedPages';

const DISAPPEARING_BUTTON_IDS = [
  'pitor-wishlist',
  'pitor-deals',
  'pitor-shop-now',
  'wms-export',
  'wms-add',
];

export default function App() {
  const [chaosState, setChaosState] = useState(null);
  const [isGlitching, setIsGlitching] = useState(false);
  const [vanishedButtons, setVanishedButtons] = useState([]);
  const [activePage, setActivePage] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [blobs, setBlobs] = useState([
    { cx: 360, cy: 300, rx: 240, ry: 200, rot: 0 },
    { cx: 880, cy: 480, rx: 260, ry: 220, rot: 25 },
    { cx: 600, cy: 650, rx: 200, ry: 170, rot: -15 },
  ]);

  // Large, organic gooey metaball blobs that reveal PITOR over 3DLogistiX and surge to half-screen
  useEffect(() => {
    let rafId;
    const startTime = performance.now();

    const animate = (now) => {
      const t = (now - startTime) / 1000;
      const cycle = t % 14;
      const surge =
        cycle > 6 && cycle < 9.5
          ? Math.sin(((cycle - 6) / 3.5) * Math.PI)
          : 0;

      setBlobs([
        {
          cx: 360 + Math.sin(t * 0.45) * 220,
          cy: 300 + Math.cos(t * 0.38) * 180,
          rx: 210 + Math.sin(t * 0.85) * 60 + surge * 460,
          ry: 180 + Math.cos(t * 0.72) * 50 + surge * 340,
          rot: t * 16,
        },
        {
          cx: 940 + Math.cos(t * 0.42) * 240,
          cy: 490 + Math.sin(t * 0.5) * 200,
          rx: 230 + Math.cos(t * 1.05) * 65 + surge * 260,
          ry: 195 + Math.sin(t * 0.8) * 55 + surge * 240,
          rot: -t * 14,
        },
        {
          cx: 640 + Math.sin(t * 0.6 + 1.2) * 280,
          cy: 640 + Math.cos(t * 0.48 + 0.7) * 190,
          rx: 165 + Math.sin(t * 1.2) * 50,
          ry: 145 + Math.cos(t * 0.95) * 45,
          rot: t * 22,
        },
        {
          cx: 1120 + Math.cos(t * 0.7) * 190,
          cy: 240 + Math.sin(t * 0.58) * 160,
          rx: 130 + Math.sin(t * 1.4) * 40,
          ry: 115 + Math.cos(t * 1.1) * 35,
          rot: -t * 20,
        },
      ]);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Periodic subtle glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 350);
    }, 5500);
    return () => clearInterval(glitchInterval);
  }, []);

  // Randomized button disappear for 3 seconds
  useEffect(() => {
    const vanishInterval = setInterval(() => {
      const randomId =
        DISAPPEARING_BUTTON_IDS[Math.floor(Math.random() * DISAPPEARING_BUTTON_IDS.length)];
      setVanishedButtons((prev) => [...prev, randomId]);
      setTimeout(() => {
        setVanishedButtons((prev) => prev.filter((id) => id !== randomId));
      }, 3000);
    }, 4500);
    return () => clearInterval(vanishInterval);
  }, []);

  const handleTriggerChaos = () => {
    const roll = Math.random();
    if (roll < 0.34) {
      window.open('about:blank', '_blank');
      setChaosState({ type: '404' });
    } else if (roll < 0.67) {
      setChaosState({ type: 'cat' });
    } else {
      setChaosState({ type: 'freeze' });
      setTimeout(() => {
        setChaosState(null);
      }, 4000);
    }
  };

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }} className={isGlitching ? 'glitch-active' : ''}>
      <div className="scanlines" />

      {/* Gooey Metaball Mask: ONLY the large, merging/splitting fluid shapes reveal PITOR */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -1 }}
      >
        <defs>
          <filter id="gooey-mask-filter" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="28" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12"
              result="goo"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.018"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="goo"
              in2="noise"
              scale="42"
              xChannelSelector="R"
              yChannelSelector="G"
              result="waterEdge"
            />
          </filter>
          <mask id="gooeyLiquidMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
            <rect x="0" y="0" width="1440" height="900" fill="black" />
            <g filter="url(#gooey-mask-filter)" fill="white">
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
          </mask>
        </defs>
      </svg>

      {/* Background Layer: 3DLogistiX WMS (Black bg, Blue & Red letters) */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          background: '#050507',
          zIndex: 10,
        }}
      >
        <LogistixWMS
          onTriggerChaos={handleTriggerChaos}
          onCrossToPitor={() => setActivePage('shop')}
          onNavigate={(page) => setActivePage(page)}
          vanishedButtons={vanishedButtons}
        />
      </div>

      {/* Foreground Layer: PITOR E-commerce masked by the large gooey fluid shapes */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          background: '#ffffff',
          zIndex: 20,
          mask: 'url(#gooeyLiquidMask)',
          WebkitMask: 'url(#gooeyLiquidMask)',
        }}
      >
        <PitorStore
          onTriggerChaos={handleTriggerChaos}
          onCrossToWMS={() => setActivePage('wms-orders')}
          onNavigate={(page) => setActivePage(page)}
          vanishedButtons={vanishedButtons}
        />
      </div>

      {/* Interconnected Sub-Pages */}
      <InterconnectedPages
        activePage={activePage}
        onNavigate={(page) => setActivePage(page)}
        onClose={() => setActivePage(null)}
        onTriggerChaos={handleTriggerChaos}
        cartCount={cartCount}
        onAddToCart={() => setCartCount((c) => c + 1)}
      />

      {/* Chaos Overlay (4s freeze, Cat Meme, 404) */}
      <ChaosOverlay chaosState={chaosState} onClose={() => setChaosState(null)} />
    </div>
  );
}
