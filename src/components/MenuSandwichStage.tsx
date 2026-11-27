import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export interface MenuSandwichStageProps {
  productId: string;
  reducedMotion?: boolean;
  className?: string;
}

export const MenuSandwichStage: React.FC<MenuSandwichStageProps> = ({
  productId,
  reducedMotion = false,
  className = 'w-full h-full'
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return;

    // In reduced motion mode, show fully assembled sandwich held statically
    if (reducedMotion) {
      const allLayers = root.querySelectorAll(
        '.shadow, .bottom-bread, .spread, .main-filling, .cheese, .veg-item, .sauce, .top-bread'
      );
      gsap.set(allLayers, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const shadow = root.querySelector('.shadow');
      const bottomBread = root.querySelector('.bottom-bread');
      const spread = root.querySelector('.spread');
      const mainFilling = root.querySelector('.main-filling');
      const cheese = root.querySelector('.cheese');
      const vegItems = root.querySelectorAll('.veg-item');
      const sauce = root.querySelector('.sauce');
      const topBread = root.querySelector('.top-bread');

      // 0.00: Clear the image area / stage
      gsap.set([bottomBread, spread, mainFilling, cheese, sauce, topBread], {
        opacity: 0,
        y: 0,
        rotation: 0
      });
      gsap.set(vegItems, { opacity: 0, y: 0 });
      gsap.set(shadow, { opacity: 0, scale: 0.85 });

      // ONE MASTER TIMELINE (Exactly 5.00s cycle)
      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease: 'power2.out' }
      });

      // ──────────────────────────────────────────────
      // 0.00–0.20: Image area is clear. Shadow fades in.
      // ──────────────────────────────────────────────
      if (shadow) {
        tl.fromTo(
          shadow,
          { opacity: 0, scale: 0.82 },
          { opacity: 0.28, scale: 1, duration: 0.20, ease: 'power1.out' },
          0.00
        );
      }

      // ──────────────────────────────────────────────
      // 0.20–0.65: Bottom bread rises into position (~12px upward, fades 0->1, settles)
      // ──────────────────────────────────────────────
      if (bottomBread) {
        tl.fromTo(
          bottomBread,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.20
        );
      }

      // ──────────────────────────────────────────────
      // 0.65–1.10: Base spread or chutney appears (~8px upward, fades in, remains aligned)
      // ──────────────────────────────────────────────
      if (spread) {
        tl.fromTo(
          spread,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.65
        );
      }

      // ──────────────────────────────────────────────
      // 1.10–1.60: Main filling enters (~14px upward, settles with subtle 1px bounce, rotation <= 2deg)
      // ──────────────────────────────────────────────
      if (mainFilling) {
        tl.fromTo(
          mainFilling,
          { opacity: 0, y: 14, rotation: -1.2 },
          { opacity: 1, y: -1, rotation: 0.4, duration: 0.35, ease: 'power2.out' },
          1.10
        );
        tl.to(
          mainFilling,
          { y: 0, rotation: 0, duration: 0.15, ease: 'sine.inOut' },
          1.45
        );
      }

      // ──────────────────────────────────────────────
      // 1.60–2.00: Cheese appears (slides gently into place, directly above main filling)
      // ──────────────────────────────────────────────
      if (cheese) {
        tl.fromTo(
          cheese,
          { opacity: 0, y: 9 },
          { opacity: 1, y: 0, duration: 0.40, ease: 'power2.out' },
          1.60
        );
      }

      // ──────────────────────────────────────────────
      // 2.00–2.45: Vegetables enter one layer at a time (80–120ms interval, aligned to centre)
      // ──────────────────────────────────────────────
      if (vegItems && vegItems.length > 0) {
        vegItems.forEach((veg, idx) => {
          const startTime = 2.00 + idx * 0.11; // 110ms interval
          tl.fromTo(
            veg,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
            startTime
          );
        });
      }

      // ──────────────────────────────────────────────
      // 2.45–2.80: Sauce, chutney, or final topping appears (short fade and upward move, does not float)
      // ──────────────────────────────────────────────
      if (sauce) {
        tl.fromTo(
          sauce,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          2.45
        );
      }

      // ──────────────────────────────────────────────
      // 2.80–3.35: Top bread moves downward into place (ease-in-out, closes cleanly, 1-2px settling)
      // ──────────────────────────────────────────────
      if (topBread) {
        tl.fromTo(
          topBread,
          { opacity: 0, y: -22 },
          { opacity: 1, y: 1.5, duration: 0.40, ease: 'power1.inOut' },
          2.80
        );
        tl.to(
          topBread,
          { y: 0, duration: 0.15, ease: 'sine.out' },
          3.20
        );
      }

      // ──────────────────────────────────────────────
      // 3.35–4.20: Hold the complete sandwich (shadow stable, finished product clearly visible)
      // ──────────────────────────────────────────────
      // (Held steadily until 4.20)

      // ──────────────────────────────────────────────
      // 4.20–4.70: Reset all layers smoothly in reverse order
      // Top bread -> Final toppings -> Vegetables -> Cheese -> Main filling -> Base spread -> Bottom bread
      // ──────────────────────────────────────────────
      if (topBread) {
        tl.to(
          topBread,
          { opacity: 0, y: -10, duration: 0.14, ease: 'power1.in' },
          4.20
        );
      }
      if (sauce) {
        tl.to(
          sauce,
          { opacity: 0, y: -6, duration: 0.12, ease: 'power1.in' },
          4.26
        );
      }
      if (vegItems && vegItems.length > 0) {
        Array.from(vegItems).reverse().forEach((veg, rIdx) => {
          tl.to(
            veg,
            { opacity: 0, y: -6, duration: 0.12, ease: 'power1.in' },
            4.32 + rIdx * 0.03
          );
        });
      }
      if (cheese) {
        tl.to(
          cheese,
          { opacity: 0, y: -6, duration: 0.12, ease: 'power1.in' },
          4.40
        );
      }
      if (mainFilling) {
        tl.to(
          mainFilling,
          { opacity: 0, y: -8, duration: 0.13, ease: 'power1.in' },
          4.46
        );
      }
      if (spread) {
        tl.to(
          spread,
          { opacity: 0, y: -6, duration: 0.12, ease: 'power1.in' },
          4.52
        );
      }
      if (bottomBread) {
        tl.to(
          bottomBread,
          { opacity: 0, y: 10, duration: 0.14, ease: 'power1.in' },
          4.56
        );
      }
      if (shadow) {
        tl.to(
          shadow,
          { opacity: 0, scale: 0.85, duration: 0.12, ease: 'power1.in' },
          4.58
        );
      }

      // ──────────────────────────────────────────────
      // 4.70–5.00: Clear the stage (restart only after every layer has reached reset position)
      // ──────────────────────────────────────────────
      tl.set(
        [bottomBread, spread, mainFilling, cheese, sauce, topBread],
        { opacity: 0, y: 0, rotation: 0 },
        4.70
      );
      if (vegItems) {
        tl.set(vegItems, { opacity: 0, y: 0 }, 4.70);
      }
      if (shadow) {
        tl.set(shadow, { opacity: 0, scale: 0.85 }, 4.70);
      }

      // Hold clear stage until 5.00s, then timeline repeats
      tl.to({}, { duration: 0.30 }, 4.70);
    }, root);

    return () => {
      ctx.revert();
    };
  }, [productId, reducedMotion]);

  // Strict Shared Sandwich Stage:
  // sandwich-stage
  //   ├── shadow
  //   ├── bottom-bread
  //   ├── spread
  //   ├── main-filling
  //   ├── cheese
  //   ├── vegetables
  //   ├── sauce
  //   └── top-bread
  return (
    <div
      ref={stageRef}
      className={`sandwich-stage relative flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 160"
        className="w-full h-full max-h-full overflow-visible drop-shadow-sm"
      >
        {/* Layer 1: shadow */}
        <g className="shadow layer-shadow" style={{ transformOrigin: '120px 125px' }}>
          <ellipse
            cx="120"
            cy="126"
            rx={productId.includes('panini') ? '86' : '76'}
            ry="14"
            fill="#1B0E05"
            opacity="0.30"
          />
        </g>

        {/* Render Confirmed Product-Specific Layers (Layers 2 through 8) */}
        {renderProductLayers(productId)}
      </svg>
    </div>
  );
};

/**
 * Generates confirmed, product-specific SVG layers for each menu item.
 * Strictly maintains DOM/z-index order:
 * 1. bottom-bread
 * 2. spread
 * 3. main-filling
 * 4. cheese
 * 5. vegetables (contains .veg-item elements)
 * 6. sauce
 * 7. top-bread
 */
function renderProductLayers(productId: string) {
  switch (productId) {
    // ──────────────────────────────────────────
    // 1. Cheese Panini (House Special)
    // ──────────────────────────────────────────
    case 'cheese-panini':
      return (
        <>
          {/* Bottom Bread */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 38 98 C 38 88, 70 84, 120 84 C 170 84, 202 88, 202 98 C 202 108, 172 118, 120 118 C 68 118, 38 108, 38 98 Z"
              fill="#A86224"
            />
            <path
              d="M 40 96 C 40 89, 72 86, 120 86 C 168 86, 200 89, 200 96 C 200 103, 170 114, 120 114 C 70 114, 40 103, 40 96 Z"
              fill="#D98A38"
            />
          </g>

          {/* Base Spread: Fresh mint-coriander green chutney */}
          <g className="spread layer-spread">
            <path
              d="M 46 95 C 65 91, 105 91, 194 95 C 185 103, 155 107, 120 107 C 85 107, 55 103, 46 95 Z"
              fill="#2E7D32"
            />
          </g>

          {/* Main Filling: Spiced potato masala base */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 92px' }}>
            <path
              d="M 44 92 C 55 86, 100 85, 196 92 C 190 99, 160 104, 120 104 C 80 104, 50 99, 44 92 Z"
              fill="#E68A2E"
            />
            <circle cx="85" cy="94" r="1.5" fill="#5E2703" opacity="0.6" />
            <circle cx="125" cy="95" r="1.5" fill="#5E2703" opacity="0.6" />
            <circle cx="160" cy="93" r="1.5" fill="#5E2703" opacity="0.6" />
          </g>

          {/* Cheese: Melted cheddar cheese layer */}
          <g className="cheese layer-cheese">
            <path
              d="M 42 88 C 70 82, 120 82, 198 88 C 192 98, 175 93, 160 100 C 145 94, 125 101, 105 93 C 85 101, 65 93, 50 98 C 42 93, 42 88, 42 88 Z"
              fill="#FFC83B"
            />
          </g>

          {/* Vegetables: 3 items (Tomato slice, Cucumber slice, Right Tomato) */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <ellipse cx="80" cy="85" rx="20" ry="9" fill="#D32F2F" />
              <ellipse cx="80" cy="85" rx="14" ry="6" fill="#B71C1C" />
              <ellipse cx="76" cy="84" rx="4" ry="2" fill="#E57373" />
              <ellipse cx="84" cy="86" rx="4" ry="2" fill="#E57373" />
            </g>
            <g className="veg-item">
              <ellipse cx="120" cy="84" rx="22" ry="9.5" fill="#43A047" />
              <ellipse cx="120" cy="84" rx="16" ry="6.5" fill="#A5D6A7" />
              <circle cx="116" cy="83" r="1" fill="#2E7D32" />
              <circle cx="124" cy="84" r="1" fill="#2E7D32" />
            </g>
            <g className="veg-item">
              <ellipse cx="160" cy="85" rx="20" ry="9" fill="#D32F2F" />
              <ellipse cx="160" cy="85" rx="14" ry="6" fill="#B71C1C" />
              <ellipse cx="156" cy="84" rx="4" ry="2" fill="#E57373" />
            </g>
          </g>

          {/* Sauce: Green chutney & sandwich masala glaze */}
          <g className="sauce layer-sauce">
            <path
              d="M 55 83 Q 85 78, 115 83 Q 145 78, 185 83"
              stroke="#1B5E20"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
          </g>

          {/* Top Bread: Golden toasted panini with grooved grill marks */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 34 76 C 34 46, 70 34, 120 34 C 170 34, 206 46, 206 76 C 206 91, 172 101, 120 101 C 68 101, 34 91, 34 76 Z"
              fill="#CF7E29"
            />
            <path
              d="M 37 72 C 37 46, 72 37, 120 37 C 168 37, 203 46, 203 72 C 203 86, 170 95, 120 95 C 70 95, 37 86, 37 72 Z"
              fill="#EAA348"
            />
            <line x1="68" y1="58" x2="108" y2="92" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
            <line x1="102" y1="44" x2="146" y2="88" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
            <line x1="138" y1="42" x2="182" y2="80" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
          </g>
        </>
      );

    // ──────────────────────────────────────────
    // 2. Bombay Masala Toast
    // ──────────────────────────────────────────
    case 'bombay-masala-toast':
      return (
        <>
          {/* Bottom Bread: Golden square toast */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 46 96 C 46 88, 75 84, 120 84 C 165 84, 194 88, 194 96 C 194 104, 165 112, 120 112 C 75 112, 46 104, 46 96 Z"
              fill="#9C5B23"
            />
            <path
              d="M 48 94 C 48 88, 77 85, 120 85 C 163 85, 192 88, 192 94 C 192 101, 163 108, 120 108 C 77 108, 48 101, 48 94 Z"
              fill="#D4863B"
            />
          </g>

          {/* Base Spread: Mint-coriander green chutney */}
          <g className="spread layer-spread">
            <path
              d="M 54 93 C 75 90, 115 90, 186 93 C 178 99, 150 103, 120 103 C 90 103, 62 99, 54 93 Z"
              fill="#2E7D32"
            />
          </g>

          {/* Main Filling: Chunky spiced potato masala */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 90px' }}>
            <path
              d="M 52 90 C 70 84, 120 84, 188 90 C 182 96, 155 101, 120 101 C 85 101, 58 96, 52 90 Z"
              fill="#E09026"
            />
            <circle cx="82" cy="91" r="2" fill="#8D4C0A" />
            <circle cx="120" cy="92" r="2.5" fill="#8D4C0A" />
            <circle cx="156" cy="90" r="2" fill="#8D4C0A" />
          </g>

          {/* Cheese: Amul processed cheese layer */}
          <g className="cheese layer-cheese">
            <path
              d="M 50 86 C 80 82, 120 82, 190 86 C 185 93, 165 90, 150 95 C 135 90, 115 95, 95 90 C 75 95, 60 89, 50 86 Z"
              fill="#FDD835"
            />
          </g>

          {/* Vegetables: 3 items (Beetroot, Cucumber, Tomato) */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <ellipse cx="78" cy="83" rx="18" ry="8" fill="#880E4F" />
              <ellipse cx="78" cy="83" rx="12" ry="5" fill="#AD1457" />
            </g>
            <g className="veg-item">
              <ellipse cx="120" cy="82" rx="20" ry="8.5" fill="#43A047" />
              <ellipse cx="120" cy="82" rx="14" ry="5.5" fill="#C8E6C9" />
            </g>
            <g className="veg-item">
              <ellipse cx="162" cy="83" rx="18" ry="8" fill="#D32F2F" />
              <ellipse cx="162" cy="83" rx="12" ry="5" fill="#FF8A80" />
            </g>
          </g>

          {/* Sauce: Chaat masala and spicy chutney sprinkle */}
          <g className="sauce layer-sauce">
            <path
              d="M 60 80 Q 90 76, 120 80 Q 150 76, 180 80"
              stroke="#BF360C"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />
          </g>

          {/* Top Bread: Toasted square bread with diagonal cut lines */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 44 74 C 44 50, 72 40, 120 40 C 168 40, 196 50, 196 74 C 196 87, 168 95, 120 95 C 72 95, 44 87, 44 74 Z"
              fill="#A86527"
            />
            <path
              d="M 46 71 C 46 48, 74 43, 120 43 C 166 43, 194 48, 194 71 C 194 83, 166 91, 120 91 C 74 91, 46 83, 46 71 Z"
              fill="#E59F4B"
            />
            <line x1="56" y1="78" x2="184" y2="52" stroke="#683408" strokeWidth="3" strokeDasharray="6 3" />
          </g>
        </>
      );

    // ──────────────────────────────────────────
    // 3. Paneer Tikka Panini
    // ──────────────────────────────────────────
    case 'paneer-tikka-panini':
      return (
        <>
          {/* Bottom Bread */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 38 98 C 38 88, 70 84, 120 84 C 170 84, 202 88, 202 98 C 202 108, 172 118, 120 118 C 68 118, 38 108, 38 98 Z"
              fill="#A86224"
            />
            <path
              d="M 40 96 C 40 89, 72 86, 120 86 C 168 86, 200 89, 200 96 C 200 103, 170 114, 120 114 C 70 114, 40 103, 40 96 Z"
              fill="#D98A38"
            />
          </g>

          {/* Base Spread: Tandoori mint spread */}
          <g className="spread layer-spread">
            <path
              d="M 46 95 C 65 91, 105 91, 194 95 C 185 103, 155 107, 120 107 C 85 107, 55 103, 46 95 Z"
              fill="#E65100"
            />
          </g>

          {/* Main Filling: Spiced paneer tikka cubes with grill edges */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 92px' }}>
            <rect x="62" y="86" width="26" height="12" rx="3" fill="#FFF8E1" stroke="#E65100" strokeWidth="1.5" />
            <line x1="66" y1="92" x2="84" y2="92" stroke="#BF360C" strokeWidth="2" strokeLinecap="round" />
            <rect x="107" y="85" width="28" height="13" rx="3" fill="#FFF8E1" stroke="#E65100" strokeWidth="1.5" />
            <line x1="112" y1="91" x2="131" y2="91" stroke="#BF360C" strokeWidth="2" strokeLinecap="round" />
            <rect x="152" y="86" width="26" height="12" rx="3" fill="#FFF8E1" stroke="#E65100" strokeWidth="1.5" />
            <line x1="156" y1="92" x2="174" y2="92" stroke="#BF360C" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Cheese: Melted mozzarella drape */}
          <g className="cheese layer-cheese">
            <path
              d="M 45 88 C 70 83, 120 83, 195 88 C 188 97, 172 92, 155 98 C 140 93, 120 99, 100 92 C 80 98, 62 92, 50 96 C 45 92, 45 88, 45 88 Z"
              fill="#FFF9C4"
            />
          </g>

          {/* Vegetables: 2 items (Green capsicum ribbons, Purple onion rings) */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <path d="M 68 85 Q 85 79, 102 85" stroke="#2E7D32" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M 138 85 Q 155 79, 172 85" stroke="#2E7D32" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
            <g className="veg-item">
              <ellipse cx="120" cy="83" rx="18" ry="7" stroke="#AB47BC" strokeWidth="3" fill="none" />
            </g>
          </g>

          {/* Sauce: Tandoori tikka glaze */}
          <g className="sauce layer-sauce">
            <path
              d="M 58 82 Q 90 77, 120 82 Q 150 77, 182 82"
              stroke="#D84315"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
          </g>

          {/* Top Bread: Panini bread with dark grill ridges */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 34 76 C 34 46, 70 34, 120 34 C 170 34, 206 46, 206 76 C 206 91, 172 101, 120 101 C 68 101, 34 91, 34 76 Z"
              fill="#CF7E29"
            />
            <path
              d="M 37 72 C 37 46, 72 37, 120 37 C 168 37, 203 46, 203 72 C 203 86, 170 95, 120 95 C 70 95, 37 86, 37 72 Z"
              fill="#EAA348"
            />
            <line x1="68" y1="58" x2="108" y2="92" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
            <line x1="102" y1="44" x2="146" y2="88" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
            <line x1="138" y1="42" x2="182" y2="80" stroke="#5E2703" strokeWidth="5" strokeLinecap="round" />
          </g>
        </>
      );

    // ──────────────────────────────────────────
    // 4. Classic Vegetable Toast
    // ──────────────────────────────────────────
    case 'classic-veg-toast':
      return (
        <>
          {/* Bottom Bread */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 46 96 C 46 88, 75 84, 120 84 C 165 84, 194 88, 194 96 C 194 104, 165 112, 120 112 C 75 112, 46 104, 46 96 Z"
              fill="#9C5B23"
            />
            <path
              d="M 48 94 C 48 88, 77 85, 120 85 C 163 85, 192 88, 192 94 C 192 101, 163 108, 120 108 C 77 108, 48 101, 48 94 Z"
              fill="#D4863B"
            />
          </g>

          {/* Base Spread: Mint-coriander green chutney */}
          <g className="spread layer-spread">
            <path
              d="M 54 93 C 75 90, 115 90, 186 93 C 178 99, 150 103, 120 103 C 90 103, 62 99, 54 93 Z"
              fill="#388E3C"
            />
          </g>

          {/* Main Filling: Sliced boiled spiced potato rounds */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 90px' }}>
            <ellipse cx="80" cy="89" rx="19" ry="8" fill="#E4A054" />
            <ellipse cx="120" cy="90" rx="20" ry="8.5" fill="#E4A054" />
            <ellipse cx="160" cy="89" rx="19" ry="8" fill="#E4A054" />
          </g>

          {/* Cheese: Soft spiced butter & cheese blend */}
          <g className="cheese layer-cheese">
            <path
              d="M 52 86 C 75 82, 120 82, 188 86 C 182 92, 158 89, 142 94 C 128 89, 110 94, 90 89 C 72 93, 58 88, 52 86 Z"
              fill="#FFF176"
            />
          </g>

          {/* Vegetables: 3 items (Cucumber, Tomato, Cucumber) */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <ellipse cx="78" cy="83" rx="18" ry="8" fill="#689F38" />
              <ellipse cx="78" cy="83" rx="13" ry="5.5" fill="#DCEDC8" />
            </g>
            <g className="veg-item">
              <ellipse cx="120" cy="82" rx="21" ry="8.5" fill="#E53935" />
              <ellipse cx="120" cy="82" rx="14" ry="5.5" fill="#FFCDD2" />
            </g>
            <g className="veg-item">
              <ellipse cx="162" cy="83" rx="18" ry="8" fill="#689F38" />
              <ellipse cx="162" cy="83" rx="13" ry="5.5" fill="#DCEDC8" />
            </g>
          </g>

          {/* Sauce: Sprinkled sandwich masala topping */}
          <g className="sauce layer-sauce">
            <circle cx="85" cy="80" r="1.5" fill="#5D4037" />
            <circle cx="105" cy="79" r="1.5" fill="#D32F2F" />
            <circle cx="125" cy="81" r="1.5" fill="#5D4037" />
            <circle cx="145" cy="79" r="1.5" fill="#388E3C" />
            <circle cx="165" cy="80" r="1.5" fill="#5D4037" />
          </g>

          {/* Top Bread: Toasted square bread */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 44 74 C 44 50, 72 40, 120 40 C 168 40, 196 50, 196 74 C 196 87, 168 95, 120 95 C 72 95, 44 87, 44 74 Z"
              fill="#A86527"
            />
            <path
              d="M 46 71 C 46 48, 74 43, 120 43 C 166 43, 194 48, 194 71 C 194 83, 166 91, 120 91 C 74 91, 46 83, 46 71 Z"
              fill="#E59F4B"
            />
            <line x1="56" y1="78" x2="184" y2="52" stroke="#683408" strokeWidth="2.5" strokeDasharray="5 3" />
          </g>
        </>
      );

    // ──────────────────────────────────────────
    // 5. Cheese Chilli Toast
    // ──────────────────────────────────────────
    case 'cheese-chilli-toast':
      return (
        <>
          {/* Bottom Bread */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 46 96 C 46 88, 75 84, 120 84 C 165 84, 194 88, 194 96 C 194 104, 165 112, 120 112 C 75 112, 46 104, 46 96 Z"
              fill="#9C5B23"
            />
            <path
              d="M 48 94 C 48 88, 77 85, 120 85 C 163 85, 192 88, 192 94 C 192 101, 163 108, 120 108 C 77 108, 48 101, 48 94 Z"
              fill="#D4863B"
            />
          </g>

          {/* Base Spread: Chilli garlic butter spread */}
          <g className="spread layer-spread">
            <path
              d="M 54 93 C 75 90, 115 90, 186 93 C 178 99, 150 103, 120 103 C 90 103, 62 99, 54 93 Z"
              fill="#FFA000"
            />
          </g>

          {/* Main Filling: Sautéed diced capsicum & onion base */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 90px' }}>
            <path
              d="M 52 90 C 70 85, 120 85, 188 90 C 182 96, 155 101, 120 101 C 85 101, 58 96, 52 90 Z"
              fill="#43A047"
            />
            <ellipse cx="90" cy="92" rx="10" ry="4" fill="#CE93D8" />
            <ellipse cx="140" cy="92" rx="10" ry="4" fill="#CE93D8" />
          </g>

          {/* Cheese: Rich melted mozzarella & cheddar blanket */}
          <g className="cheese layer-cheese">
            <path
              d="M 48 85 C 75 80, 120 80, 192 85 C 188 96, 170 91, 150 97 C 135 91, 115 97, 95 91 C 75 96, 58 90, 48 85 Z"
              fill="#FFD54F"
            />
          </g>

          {/* Vegetables: 2 items (Fiery green chillies, diced bell peppers) */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <ellipse cx="80" cy="83" rx="7" ry="3.5" stroke="#1B5E20" strokeWidth="2.5" fill="#A5D6A7" />
              <ellipse cx="130" cy="83" rx="7" ry="3.5" stroke="#1B5E20" strokeWidth="2.5" fill="#A5D6A7" />
            </g>
            <g className="veg-item">
              <ellipse cx="105" cy="82" rx="7" ry="3.5" stroke="#1B5E20" strokeWidth="2.5" fill="#A5D6A7" />
              <ellipse cx="155" cy="82" rx="7" ry="3.5" stroke="#1B5E20" strokeWidth="2.5" fill="#A5D6A7" />
              <circle cx="95" cy="84" r="2" fill="#D32F2F" />
              <circle cx="142" cy="84" r="2" fill="#D32F2F" />
            </g>
          </g>

          {/* Sauce: Chilli flakes & herb dusting */}
          <g className="sauce layer-sauce">
            <circle cx="75" cy="80" r="1.5" fill="#B71C1C" />
            <circle cx="100" cy="79" r="1.5" fill="#2E7D32" />
            <circle cx="120" cy="81" r="1.5" fill="#B71C1C" />
            <circle cx="140" cy="79" r="1.5" fill="#2E7D32" />
            <circle cx="165" cy="80" r="1.5" fill="#B71C1C" />
          </g>

          {/* Top Bread: Golden grilled toast with cheese glaze */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 44 74 C 44 50, 72 40, 120 40 C 168 40, 196 50, 196 74 C 196 87, 168 95, 120 95 C 72 95, 44 87, 44 74 Z"
              fill="#B87326"
            />
            <path
              d="M 46 71 C 46 48, 74 43, 120 43 C 166 43, 194 48, 194 71 C 194 83, 166 91, 120 91 C 74 91, 46 83, 46 71 Z"
              fill="#E59E44"
            />
            <line x1="60" y1="76" x2="180" y2="54" stroke="#683408" strokeWidth="2.5" strokeDasharray="6 3" />
          </g>
        </>
      );

    // ──────────────────────────────────────────
    // 6. Chocolate Panini (Sweet Item)
    // ──────────────────────────────────────────
    case 'chocolate-panini':
      return (
        <>
          {/* Bottom Bread: Sweet brioche panini */}
          <g className="bottom-bread layer-bottom-bread">
            <path
              d="M 38 98 C 38 88, 70 84, 120 84 C 170 84, 202 88, 202 98 C 202 108, 172 118, 120 118 C 68 118, 38 108, 38 98 Z"
              fill="#8D4C18"
            />
            <path
              d="M 40 96 C 40 89, 72 86, 120 86 C 168 86, 200 89, 200 96 C 200 103, 170 114, 120 114 C 70 114, 40 103, 40 96 Z"
              fill="#C27A34"
            />
          </g>

          {/* Base Spread: Hazelnut butter spread */}
          <g className="spread layer-spread">
            <path
              d="M 46 95 C 65 91, 105 91, 194 95 C 185 103, 155 107, 120 107 C 85 107, 55 103, 46 95 Z"
              fill="#4E2B10"
            />
          </g>

          {/* Main Filling: Rich dark chocolate ganache slab */}
          <g className="main-filling layer-main-filling" style={{ transformOrigin: '120px 92px' }}>
            <path
              d="M 44 91 C 65 85, 115 85, 196 91 C 190 99, 160 104, 120 104 C 80 104, 50 99, 44 91 Z"
              fill="#271406"
            />
            <path d="M 70 91 Q 120 87, 170 91" stroke="#3D200B" strokeWidth="2" fill="none" />
          </g>

          {/* Cheese equivalent: White chocolate ribbons */}
          <g className="cheese layer-cheese">
            <path
              d="M 48 87 C 75 83, 120 83, 192 87 C 185 95, 168 91, 150 96 C 135 92, 115 97, 95 91 C 75 96, 60 91, 48 87 Z"
              fill="#FFF8E7"
            />
          </g>

          {/* Vegetables equivalent: Fresh banana medallions & roasted almond flakes */}
          <g className="vegetables layer-vegetables">
            <g className="veg-item">
              <ellipse cx="80" cy="84" rx="15" ry="7" fill="#FFF59D" stroke="#FBC02D" strokeWidth="1" />
              <ellipse cx="120" cy="83" rx="16" ry="7.5" fill="#FFF59D" stroke="#FBC02D" strokeWidth="1" />
              <ellipse cx="160" cy="84" rx="15" ry="7" fill="#FFF59D" stroke="#FBC02D" strokeWidth="1" />
            </g>
            <g className="veg-item">
              <ellipse cx="98" cy="82" rx="7" ry="3" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1" />
              <ellipse cx="142" cy="82" rx="7" ry="3" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1" />
            </g>
          </g>

          {/* Sauce: Molten dark chocolate drizzle */}
          <g className="sauce layer-sauce">
            <path
              d="M 52 82 Q 85 77, 120 82 Q 155 77, 188 82"
              stroke="#150802"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
          </g>

          {/* Top Bread: Warm pressed chocolate panini top */}
          <g className="top-bread layer-top-bread">
            <path
              d="M 34 76 C 34 46, 70 34, 120 34 C 170 34, 206 46, 206 76 C 206 91, 172 101, 120 101 C 68 101, 34 91, 34 76 Z"
              fill="#A8581C"
            />
            <path
              d="M 37 72 C 37 46, 72 37, 120 37 C 168 37, 203 46, 203 72 C 203 86, 170 95, 120 95 C 70 95, 37 86, 37 72 Z"
              fill="#C77329"
            />
            <line x1="68" y1="58" x2="108" y2="92" stroke="#3E1A04" strokeWidth="5" strokeLinecap="round" />
            <line x1="102" y1="44" x2="146" y2="88" stroke="#3E1A04" strokeWidth="5" strokeLinecap="round" />
            <line x1="138" y1="42" x2="182" y2="80" stroke="#3E1A04" strokeWidth="5" strokeLinecap="round" />
          </g>
        </>
      );

    default:
      return null;
  }
}
