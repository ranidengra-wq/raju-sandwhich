import React from 'react';

interface SandwichLayersProps {
  className?: string;
  isBitten?: boolean;
}

/**
 * 8-Layer Authentic Grilled Panini Sandwich.
 * Uses a single unified coordinate space (viewBox="0 0 500 300", center X=250).
 * All 8 layers are precisely proportioned so that when closed (transforms at 0),
 * they form one delicious, cohesive, artisan-pressed sandwich.
 */
export const SandwichLayers: React.FC<SandwichLayersProps> = ({
  className = "",
  isBitten = false
}) => {
  return (
    <div
      className={`relative w-full max-w-[480px] aspect-[16/10] mx-auto select-none ${className}`}
      aria-label="Artisan grilled panini sandwich"
      role="img"
    >
      {/* 8. Ground Shadow Layer */}
      <div
        className="layer-shadow absolute inset-0 z-0 flex items-center justify-center pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full" fill="none">
          <defs>
            <radialGradient id="paniniGroundShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0B0602" stopOpacity="0.75" />
              <stop offset="55%" stopColor="#150B04" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#150B04" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="250" cy="235" rx="195" ry="24" fill="url(#paniniGroundShadow)" />
          <ellipse cx="250" cy="233" rx="140" ry="12" fill="#0A0502" opacity="0.5" />
        </svg>
      </div>

      {/* 7. Bottom Bread Layer */}
      <div
        className="layer-bottom-bread absolute inset-0 z-10 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-sm" fill="none">
          <defs>
            <linearGradient id="botCrustGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C47E38" />
              <stop offset="45%" stopColor="#8A4E1B" />
              <stop offset="100%" stopColor="#4A2508" />
            </linearGradient>
            <linearGradient id="botCrumbGrad" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#F5DFB3" />
              <stop offset="50%" stopColor="#E9C587" />
              <stop offset="100%" stopColor="#D9A85B" />
            </linearGradient>
          </defs>

          {/* Bread crumb surface */}
          <path
            d="M 55 178 C 55 148, 120 138, 250 138 C 380 138, 445 148, 445 178 C 445 210, 390 230, 250 230 C 110 230, 55 210, 55 178 Z"
            fill="url(#botCrumbGrad)"
          />
          {/* Bottom crust thickness & toasted bevel */}
          <path
            d="M 55 178 C 55 210, 110 230, 250 230 C 390 230, 445 210, 445 178 C 445 220, 380 245, 250 245 C 120 245, 55 220, 55 178 Z"
            fill="url(#botCrustGrad)"
          />
          {/* Underside grill lines */}
          <g stroke="#613109" strokeWidth="4.5" strokeLinecap="round" opacity="0.35">
            <line x1="125" y1="175" x2="215" y2="225" />
            <line x1="185" y1="162" x2="290" y2="232" />
            <line x1="260" y1="158" x2="370" y2="228" />
            <line x1="330" y1="165" x2="405" y2="210" />
          </g>
        </svg>
      </div>

      {/* 6. Lower Filling Layer (Buttered Spiced Base & Masala Crumb) */}
      <div
        className="layer-lower-filling absolute inset-0 z-15 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="lowerButterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F9DB74" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#DF9B28" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          {/* Buttered seasoned bed */}
          <path
            d="M 70 174 C 95 152, 165 144, 250 144 C 335 144, 405 152, 430 174 C 405 196, 345 212, 250 212 C 155 212, 95 196, 70 174 Z"
            fill="url(#lowerButterGrad)"
          />
          {/* Fine spice specks: Chaat masala & cracked black pepper */}
          <g fill="#5E3812" opacity="0.6">
            <circle cx="120" cy="172" r="1.5" />
            <circle cx="160" cy="165" r="1.2" />
            <circle cx="210" cy="168" r="1.5" />
            <circle cx="270" cy="162" r="1.3" />
            <circle cx="330" cy="166" r="1.5" />
            <circle cx="380" cy="174" r="1.2" />
            <circle cx="240" cy="188" r="1.4" />
            <circle cx="295" cy="184" r="1.3" />
          </g>
        </svg>
      </div>

      {/* 5. Sauce Layer (Fresh Emerald Mint & Coriander Chutney) */}
      <div
        className="layer-sauce absolute inset-0 z-20 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="chutneyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3C912B" />
              <stop offset="60%" stopColor="#2A6E1C" />
              <stop offset="100%" stopColor="#1E4E14" />
            </linearGradient>
          </defs>
          {/* Thick savory green chutney layer */}
          <path
            d="M 75 172 C 98 152, 168 143, 250 143 C 332 143, 402 152, 425 172 C 405 194, 345 208, 250 208 C 155 208, 95 194, 75 172 Z"
            fill="url(#chutneyGrad)"
            opacity="0.95"
          />
          {/* Bright chutney gloss ribbons */}
          <path
            d="M 95 170 C 130 158, 205 152, 250 152 C 305 152, 375 160, 405 174 C 370 188, 315 196, 248 196 C 178 196, 122 188, 95 170 Z"
            fill="#4FB338"
            opacity="0.75"
          />
        </svg>
      </div>

      {/* 4. Main Filling Layer (Turmeric Spiced Potato Rounds & Grilled Paneer) */}
      <div
        className="layer-main-filling absolute inset-0 z-30 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-sm" fill="none">
          {/* Golden Spiced Potato (Aloo) Rounds */}
          <g>
            <ellipse cx="140" cy="172" rx="42" ry="24" transform="rotate(-6 140 172)" fill="#E0A72B" stroke="#B87B10" strokeWidth="2" />
            <circle cx="132" cy="170" r="2.5" fill="#6B4105" opacity="0.6" />
            <ellipse cx="230" cy="168" rx="46" ry="26" fill="#F0B533" stroke="#B87B10" strokeWidth="2" />
            <circle cx="225" cy="166" r="2.5" fill="#6B4105" opacity="0.6" />
            <ellipse cx="320" cy="170" rx="44" ry="25" transform="rotate(8 320 170)" fill="#E5AC2E" stroke="#B87B10" strokeWidth="2" />
            <ellipse cx="388" cy="174" rx="36" ry="20" transform="rotate(12 388 174)" fill="#DDA025" stroke="#B87B10" strokeWidth="2" />
          </g>

          {/* Grilled Paneer Cubes with char lines */}
          <g transform="rotate(8 245 160)">
            <rect x="225" y="150" width="44" height="22" rx="4" fill="#FAF5E8" stroke="#D19E52" strokeWidth="2" />
            <line x1="234" y1="154" x2="242" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
            <line x1="248" y1="154" x2="256" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="rotate(-6 185 162)">
            <rect x="168" y="152" width="38" height="20" rx="3.5" fill="#FAF5E8" stroke="#D19E52" strokeWidth="2" />
            <line x1="178" y1="156" x2="184" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* 3. Tomato & Vegetables Layer (Ripe Tomatoes, Cucumber rounds, Crisp Capsicum) */}
      <div
        className="layer-vegetables absolute inset-0 z-40 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-md" fill="none">
          {/* Cucumbers with ridges */}
          <g transform="rotate(-7 115 156)">
            <ellipse cx="115" cy="156" rx="38" ry="22" fill="#78B953" stroke="#3A701E" strokeWidth="3.5" />
            <ellipse cx="115" cy="156" rx="30" ry="16" fill="#A8DC7C" />
            <circle cx="110" cy="155" r="1.5" fill="#3A701E" opacity="0.6" />
            <circle cx="120" cy="157" r="1.5" fill="#3A701E" opacity="0.6" />
          </g>
          <g transform="rotate(6 375 154)">
            <ellipse cx="375" cy="154" rx="38" ry="22" fill="#78B953" stroke="#3A701E" strokeWidth="3.5" />
            <ellipse cx="375" cy="154" rx="30" ry="16" fill="#A8DC7C" />
            <circle cx="370" cy="153" r="1.5" fill="#3A701E" opacity="0.6" />
          </g>

          {/* Ripe Red Tomatoes */}
          <g transform="rotate(-3 195 150)">
            <ellipse cx="195" cy="150" rx="46" ry="26" fill="#D63024" stroke="#8F140C" strokeWidth="2.5" />
            <path d="M 180 145 C 185 139, 195 139, 195 145 C 195 151, 185 152, 180 145 Z" fill="#99150C" />
            <path d="M 205 146 C 215 142, 222 148, 218 154 C 212 158, 204 153, 205 146 Z" fill="#99150C" />
            <ellipse cx="187" cy="143" rx="2" ry="1" fill="#FFD152" />
            <ellipse cx="212" cy="148" rx="2" ry="1" fill="#FFD152" />
          </g>
          <g transform="rotate(7 290 148)">
            <ellipse cx="290" cy="148" rx="48" ry="27" fill="#E3392D" stroke="#8F140C" strokeWidth="2.5" />
            <path d="M 275 143 C 280 136, 290 137, 290 143 C 290 149, 280 150, 275 143 Z" fill="#99150C" />
            <ellipse cx="282" cy="141" rx="2" ry="1" fill="#FFD152" />
          </g>

          {/* Green Capsicum strips */}
          <path d="M 140 142 C 160 135, 190 139, 175 152" stroke="#207A2B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M 320 138 C 350 133, 370 145, 355 157" stroke="#248A31" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* 2. Cheese Layer (Molten Melted Cheese Blanket with Natural Pulls & Drips) */}
      <div
        className="layer-cheese absolute inset-0 z-50 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="cheeseLayerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF9E0" />
              <stop offset="45%" stopColor="#FFEA85" />
              <stop offset="100%" stopColor="#F5B927" />
            </linearGradient>
          </defs>

          {/* Molten cheese blanket with authentic cheese pulls and organic drips */}
          <path
            d="M 65 148 
               C 80 133, 150 126, 250 126 
               C 350 126, 420 133, 435 148 
               C 440 163, 425 176, 400 173
               C 385 170, 380 186, 365 190
               C 355 193, 345 173, 330 173
               C 315 173, 305 200, 290 203
               C 275 206, 265 174, 245 174
               C 225 174, 215 193, 195 190
               C 180 188, 175 170, 160 170
               C 145 170, 138 196, 120 198
               C 105 200, 100 168, 80 170
               C 65 170, 60 158, 65 148 Z"
            fill="url(#cheeseLayerGrad)"
            stroke="#DF9E1D"
            strokeWidth="1.5"
          />
          {/* Cheese gloss shine */}
          <path
            d="M 110 140 C 160 132, 240 131, 310 132 C 380 133, 400 140, 400 140"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Herb sprinkles */}
          <g fill="#2B5919">
            <circle cx="150" cy="144" r="1.5" />
            <circle cx="210" cy="141" r="1.5" />
            <circle cx="260" cy="144" r="1.5" />
            <circle cx="305" cy="142" r="1.5" />
            <circle cx="350" cy="148" r="1.5" />
          </g>
        </svg>
      </div>

      {/* 1. Top Bread Layer (Grilled Artisan Panini Top Loaf) */}
      <div
        className="layer-top-bread absolute inset-0 z-60 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-xl" fill="none">
          <defs>
            <linearGradient id="topPaniniGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F9DF9C" />
              <stop offset="25%" stopColor="#E5A64C" />
              <stop offset="65%" stopColor="#B3651C" />
              <stop offset="100%" stopColor="#753508" />
            </linearGradient>
            <linearGradient id="butterGlazeGrad" x1="0" y1="0" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#FFF2B8" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#FFE17D" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#C47E24" stopOpacity="0" />
            </linearGradient>
            <clipPath id="sandwichBiteMaskUnique">
              {isBitten ? (
                <path
                  d="M 0 0 L 500 0 L 500 300 L 0 300 Z M 50 130 C 68 132, 85 120, 95 135 C 105 150, 90 165, 108 176 C 112 188, 92 200, 50 205 Z"
                  clipRule="evenodd"
                />
              ) : (
                <rect width="500" height="300" />
              )}
            </clipPath>
          </defs>

          <g clipPath="url(#sandwichBiteMaskUnique)">
            {/* Top bread dome */}
            <path
              d="M 55 142 
                 C 55 85, 130 55, 250 55 
                 C 370 55, 445 85, 445 142 
                 C 445 175, 385 192, 250 192 
                 C 115 192, 55 175, 55 142 Z"
              fill="url(#topPaniniGrad)"
            />
            {/* Butter Glaze highlight sheen */}
            <path
              d="M 75 130 
                 C 75 95, 140 70, 250 70 
                 C 360 70, 425 95, 425 130 
                 C 390 110, 330 95, 250 95 
                 C 170 95, 110 110, 75 130 Z"
              fill="url(#butterGlazeGrad)"
            />
            {/* Distinct Cast-Iron Grill Lines */}
            <g stroke="#3D1A04" strokeWidth="7" strokeLinecap="round" opacity="0.85">
              <line x1="110" y1="105" x2="190" y2="175" />
              <line x1="165" y1="82" x2="265" y2="178" />
              <line x1="230" y1="68" x2="340" y2="172" />
              <line x1="305" y1="72" x2="405" y2="160" />
              <line x1="375" y1="88" x2="435" y2="140" />
            </g>
            {/* Crust shadow lip along lower rim */}
            <path
              d="M 55 142 C 55 175, 115 192, 250 192 C 385 192, 445 175, 445 142 C 445 152, 385 172, 250 172 C 115 172, 55 152, 55 142 Z"
              fill="#522405"
              opacity="0.75"
            />
          </g>

          {isBitten && (
            <g>
              <path
                d="M 52 132 C 70 134, 86 122, 96 136 C 106 151, 92 166, 109 177 C 112 188, 93 199, 52 204 Z"
                fill="#F7E2AC"
                stroke="#6E380D"
                strokeWidth="2.5"
              />
              <path d="M 88 142 Q 95 148 92 155" stroke="#F5B927" strokeWidth="3" strokeLinecap="round" />
              <path d="M 98 162 Q 104 166 100 172" stroke="#F5B927" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
