import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SandwichHero } from './components/SandwichHero';
import { MenuSection } from './components/MenuSection';
import { FriendsSharingSection } from './components/FriendsSharingSection';
import { StorySection } from './components/StorySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'raju_gupshup_reduced_motion';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    // Check saved local storage preference
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      return saved === 'true';
    }
    // Fall back to system preference
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Tray state preserved globally across the app
  const [tray, setTray] = useState<{ [id: string]: number }>({});

  const handleUpdateTray = (id: string, delta: number) => {
    setTray(prev => {
      const current = prev[id] || 0;
      const next = current + delta;
      const copy = { ...prev };
      if (next <= 0) {
        delete copy[id];
      } else {
        copy[id] = next;
      }
      return copy;
    });
  };

  const handleClearTray = () => {
    setTray({});
  };

  const handleToggleReducedMotion = () => {
    setReducedMotion(prev => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  };

  const totalTrayCount = Object.values(tray).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen w-full bg-[#265121] text-[#FDCC6E] overflow-x-hidden selection:bg-[#FDCC6E] selection:text-[#4D3726]">
      {/* 1. Header Navigation */}
      <Header
        onReducedMotionToggle={handleToggleReducedMotion}
        reducedMotion={reducedMotion}
        trayCount={totalTrayCount}
      />

      <main className="w-full">
        {/* 1 & 2. Continuous Hero Poster & Pinned Sandwich-Opening Story */}
        <SandwichHero reducedMotion={reducedMotion} />

        {/* 3. Menu Section ("Ab batao, kya khaoge?") */}
        <MenuSection
          tray={tray}
          onUpdateTray={handleUpdateTray}
          onClearTray={handleClearTray}
          reducedMotion={reducedMotion}
        />

        {/* 4. Friends-Sharing Interaction ("Sandwich itna delicious, ek bite pe kaise rukoge?") */}
        <FriendsSharingSection reducedMotion={reducedMotion} />

        {/* 5. Factual Churchgate Story ("Churchgate ki routine mein, ek sandwich break.") */}
        <StorySection reducedMotion={reducedMotion} />

        {/* 6. Stall Location & Directions ("Churchgate aaye? Gupshup karke jaana.") */}
        <LocationSection reducedMotion={reducedMotion} />
      </main>

      {/* 7. Closing Conversation & Footer ("Agli gupshup Raju pe.") */}
      <Footer
        onReducedMotionToggle={handleToggleReducedMotion}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
