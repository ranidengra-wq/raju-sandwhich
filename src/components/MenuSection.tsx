import React, { useState, useEffect, useRef } from 'react';
import { MENU_ITEMS, FEATURED_ITEM, MenuItem } from '../data/restaurantData';
import { MenuSandwichStage } from './MenuSandwichStage';
import { Plus, Minus, Check, Flame } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MenuSectionProps {
  tray: { [id: string]: number };
  onUpdateTray: (id: string, delta: number) => void;
  onClearTray: () => void;
  reducedMotion?: boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  tray,
  onUpdateTray,
  onClearTray,
  reducedMotion = false
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'paninis' | 'classic' | 'sweet'>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Animated heading refs
  const headingContainerRef = useRef<HTMLDivElement>(null);
  const headingWrapperRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const driftTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const validWords = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (prefersReduced) {
      if (validWords.length > 0) {
        gsap.set(validWords, { opacity: 1, y: 0 });
      }
      return;
    }

    if (!headingWrapperRef.current || validWords.length === 0) return;

    // Reset words to initial state: 20px below baseline, opacity 0
    gsap.set(validWords, { opacity: 0, y: 20 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headingWrapperRef.current,
          start: 'top 75%',
          once: true,
        },
        onComplete: () => {
          // Clear transform & opacity properties so baseline and font antialiasing are native & pure
          gsap.set(validWords, { clearProps: 'transform,opacity' });

          // Coordinated subtle horizontal drift for the full sentence group (±5px, slow 6s cycle)
          if (headingWrapperRef.current && !reducedMotion) {
            driftTweenRef.current = gsap.to(headingWrapperRef.current, {
              x: 5,
              duration: 3,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          }
        },
      });

      // Coordinated word arrival sequence: Ab -> batao, -> kya -> khaoge?
      tl.to(validWords, {
        opacity: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      });
    }, headingContainerRef);

    return () => {
      driftTweenRef.current?.kill();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleMouseEnter = () => {
    driftTweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    driftTweenRef.current?.resume();
  };

  // Filter items without duplicating the featured item
  const filteredItems = activeTab === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeTab);

  // Check if featured item belongs to current active filter
  const showFeaturedInTab = activeTab === 'all' || activeTab === FEATURED_ITEM.category;

  const handleAdd = (item: MenuItem) => {
    onUpdateTray(item.id, 1);
    setToastMessage(`Added 1× ${item.name} to tray`);
    setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  const totalItemsCount = Object.values(tray).reduce((a, b) => a + b, 0);
  const allItemsList = [FEATURED_ITEM, ...MENU_ITEMS];
  const totalTrayPrice = Object.entries(tray).reduce((sum, [id, qty]) => {
    const item = allItemsList.find(i => i.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  return (
    <section
      id="menu"
      className="relative w-full bg-[#FDCC6E] text-[#4D3726] py-20 sm:py-28 px-5 sm:px-8 md:px-12 selection:bg-[#265121] selection:text-[#FDCC6E] scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div
            ref={headingContainerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onFocus={handleMouseEnter}
            onBlur={handleMouseLeave}
            className="relative inline-block w-full max-w-4xl mx-auto"
          >
            <h2
              aria-label="Ab batao, kya khaoge?"
              className="font-display font-extrabold text-[clamp(2.4rem,6vw,4.5rem)] text-[#4D3726] leading-[1.12] tracking-tight text-center select-none"
            >
              <span className="sr-only">Ab batao, kya khaoge?</span>
              <span
                ref={headingWrapperRef}
                aria-hidden="true"
                className="inline-flex flex-wrap items-center justify-center gap-x-[0.32em] gap-y-1.5 will-change-transform"
              >
                {/* Word Group 1 (Mobile Line 1): "Ab batao," */}
                <span className="inline-flex items-center gap-[0.32em] whitespace-nowrap">
                  <span
                    ref={el => { wordRefs.current[0] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    Ab
                  </span>
                  <span
                    ref={el => { wordRefs.current[1] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    batao,
                  </span>
                </span>

                {/* Word Group 2 (Mobile Line 2): "kya khaoge?" */}
                <span className="inline-flex items-center gap-[0.32em] whitespace-nowrap">
                  <span
                    ref={el => { wordRefs.current[2] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    kya
                  </span>
                  <span
                    ref={el => { wordRefs.current[3] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    khaoge?
                  </span>
                </span>
              </span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex items-center justify-center gap-2 sm:gap-3 mt-6 flex-wrap"
            role="tablist"
            aria-label="Menu categories"
          >
            {[
              { id: 'all', label: 'All Items' },
              { id: 'paninis', label: 'Signature Paninis' },
              { id: 'classic', label: 'Bombay Classic Toasts' },
              { id: 'sweet', label: 'Sweet Breaks' }
            ].map(tab => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 sm:px-5 py-2 rounded-full font-display font-bold text-xs sm:text-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#265121] ${
                  activeTab === tab.id
                    ? 'bg-[#265121] text-[#FDCC6E] shadow-md scale-105'
                    : 'bg-white/70 text-[#4D3726] hover:bg-white hover:text-[#265121]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Item Spotlight Card (Does NOT duplicate in the grid!) */}
        {showFeaturedInTab && (
          <div className="mb-10 bg-[#265121] text-[#FDCC6E] rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-[#265121]/30 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-[#FDCC6E] text-[#4D3726] text-xs font-display font-extrabold rounded-full uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#C43818]" />
                  Featured Today
                </span>
                <span className="text-xs text-[#FDCC6E]/80">House Special</span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-4xl text-[#FDCC6E] tracking-tight mt-1">
                {FEATURED_ITEM.name}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#FDF9F0]/90 leading-relaxed font-normal">
                {FEATURED_ITEM.description}
              </p>

              <div className="flex items-center gap-6 mt-6">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#FDCC6E]/70 font-semibold block">Price</span>
                  <div className="font-display font-black text-3xl text-white tabular-nums">
                    ₹{FEATURED_ITEM.price}
                  </div>
                </div>

                {/* Single consistent action label & quantity toggle */}
                {(tray[FEATURED_ITEM.id] || 0) > 0 ? (
                  <div className="flex items-center gap-2 bg-[#FDCC6E] text-[#4D3726] rounded-full px-4 py-2 shadow-md">
                    <button
                      onClick={() => onUpdateTray(FEATURED_ITEM.id, -1)}
                      className="w-7 h-7 rounded-full bg-[#4D3726]/10 flex items-center justify-center font-bold text-base hover:bg-[#4D3726]/20 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-display font-extrabold text-base tabular-nums px-2" aria-live="polite">
                      {tray[FEATURED_ITEM.id]} in tray
                    </span>
                    <button
                      onClick={() => onUpdateTray(FEATURED_ITEM.id, 1)}
                      className="w-7 h-7 rounded-full bg-[#4D3726]/10 flex items-center justify-center font-bold text-base hover:bg-[#4D3726]/20 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleAdd(FEATURED_ITEM)}
                    className="px-6 py-3 bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-sm rounded-full shadow-lg hover:bg-white hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 focus:ring-2 focus:ring-white"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to tray</span>
                  </button>
                )}
              </div>
            </div>

            {/* Featured Visual Assembly Stage */}
            <div className="relative w-full max-w-[280px] aspect-square flex items-center justify-center p-2" aria-hidden="true">
              <MenuSandwichStage
                productId={FEATURED_ITEM.id}
                reducedMotion={reducedMotion}
                className="w-full h-full"
              />
            </div>
          </div>
        )}

        {/* Product Grid (All remaining items - zero duplicates) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map(item => {
            const qty = tray[item.id] || 0;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-[#4D3726]/10 group hover:-translate-y-1 focus-within:ring-2 focus-within:ring-[#265121]"
              >
                <div>
                  {/* Category Indicator */}
                  <div className="flex items-center justify-between mb-3 text-xs font-semibold text-stone-600 uppercase tracking-wider">
                    <span>{item.category === 'paninis' ? 'Panini' : item.category === 'classic' ? 'Bombay Toast' : 'Sweet Panini'}</span>
                    {qty > 0 && (
                      <span className="text-[#265121] font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> In Tray ({qty})
                      </span>
                    )}
                  </div>

                  {/* Coordinated Sandwich Assembly Animation */}
                  <div className="w-full h-32 rounded-xl bg-[#FDF9F0] border border-[#FDCC6E]/30 flex items-center justify-center p-2 mb-4 overflow-hidden" aria-hidden="true">
                    <MenuSandwichStage
                      productId={item.id}
                      reducedMotion={reducedMotion}
                      className="w-full h-full"
                    />
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#4D3726] tracking-tight group-hover:text-[#265121] transition-colors">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Card Footer: Price & Quantity Controls */}
                <div className="pt-5 mt-5 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-stone-600 font-semibold block">Price</span>
                    <span className="font-display font-extrabold text-2xl text-[#4D3726] tabular-nums">
                      ₹{item.price}
                    </span>
                  </div>

                  {qty > 0 ? (
                    <div className="flex items-center gap-2 bg-[#265121] text-[#FDCC6E] rounded-full px-3 py-1.5 shadow-md">
                      <button
                        onClick={() => onUpdateTray(item.id, -1)}
                        className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm hover:bg-white/30 cursor-pointer"
                        aria-label={`Remove one ${item.name}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-bold text-sm tabular-nums px-1" aria-live="polite">{qty}</span>
                      <button
                        onClick={() => onUpdateTray(item.id, 1)}
                        className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm hover:bg-white/30 cursor-pointer"
                        aria-label={`Add one ${item.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAdd(item)}
                      className="px-4 py-2 bg-[#265121] text-[#FDCC6E] font-display font-bold text-xs sm:text-sm rounded-full shadow-sm hover:bg-[#1B3B17] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 focus:ring-2 focus:ring-[#265121]"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add to tray</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lunch Break Tray Summary (Clearly identified as prototype order estimate) */}
        {totalItemsCount > 0 && (
          <div className="mt-12 bg-[#265121] text-[#FDCC6E] rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#FDCC6E]/30 animate-in slide-in-from-bottom-3 duration-300">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FDCC6E] text-[#4D3726] flex items-center justify-center font-display font-extrabold text-lg">
                {totalItemsCount}
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-[#FDCC6E]">
                  Break Tray Estimate: ₹{totalTrayPrice}
                </h4>
                <p className="text-xs text-[#FDCC6E]/80">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected. (Interactive order planning prototype)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClearTray}
                className="px-3 py-1.5 text-xs text-[#FDCC6E]/80 hover:text-white transition-colors cursor-pointer"
              >
                Clear tray
              </button>
              <a
                href="#find-us"
                className="px-5 py-2.5 bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-sm rounded-full shadow-md hover:bg-white transition-all cursor-pointer"
              >
                View stall location →
              </a>
            </div>
          </div>
        )}

        {/* Confirmation feedback toast */}
        {toastMessage && (
          <div
            className="fixed bottom-6 right-6 z-50 bg-[#4D3726] text-[#FDCC6E] px-4 py-2.5 rounded-xl shadow-2xl border border-[#FDCC6E]/30 text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2"
            role="status"
            aria-live="polite"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </section>
  );
};
