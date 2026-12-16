import React, { useEffect, useState } from 'react';
import PitorStore from './components/PitorStore';
import SeaCollisionDivider from './components/SeaCollisionDivider';
import LogistixWMS from './components/LogistixWMS';
import ChaosOverlay from './components/ChaosOverlay';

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

  // Randomized chaos: 404 new tab, Cat Meme, or 4-second screen freeze
  const handleTriggerChaos = () => {
    const roll = Math.random();
    if (roll < 0.34) {
      // Open 404 in new tab + show 404 modal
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

  // Mixed path: E-commerce -> WMS
  const handleCrossToWMS = () => {
    document.getElementById('wms-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Mixed path: WMS -> E-commerce
  const handleCrossToPitor = () => {
    document.getElementById('pitor-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`relative min-h-screen ${isGlitching ? 'glitch-active' : ''}`}>
      {/* Subtle CRT / Glitch Scanlines */}
      <div className="fixed inset-0 scanlines z-40" />

      {/* Top Half: PITOR E-commerce */}
      <PitorStore
        onTriggerChaos={handleTriggerChaos}
        onCrossToWMS={handleCrossToWMS}
        vanishedButtons={vanishedButtons}
      />

      {/* Colliding Seas Neon Divider */}
      <SeaCollisionDivider />

      {/* Bottom Half: 3DLogistiX WMS */}
      <LogistixWMS
        onTriggerChaos={handleTriggerChaos}
        onCrossToPitor={handleCrossToPitor}
        vanishedButtons={vanishedButtons}
      />

      {/* Chaos Overlay (4s freeze, Cat Meme, 404) */}
      <ChaosOverlay chaosState={chaosState} onClose={() => setChaosState(null)} />
    </div>
  );
}
