import React from 'react';

export type BiteStage = 0 | 1 | 2 | 3 | 4 | 5;

interface BiteSandwichProps {
  stage: BiteStage;
  isSquashed?: boolean;
  className?: string;
}

/**
 * BiteSandwich component providing 6 distinct visual states:
 * State 0 (FULL): Complete grilled artisan panini with counter shadow.
 * State 1 (BITE_1): Small bite removed from both left & right edges with exposed crumb & cheese.
 * State 2 (BITE_2): Deeper bite removed from left & right, showing juicy interior fillings.
 * State 3 (BITE_3): Reduced to ~60-65% width with authentic teeth bite contours.
 * State 4 (BITE_4): The prized center portion (~35-40% width) with molten cheese drips.
 * State 5 (FINISHED): Fully eaten! Delicate golden toasted crumbs resting on the counter.
 */
export const BiteSandwich: React.FC<BiteSandwichProps> = ({
  stage,
  isSquashed = false,
  className = "",
}) => {
  // Shadow radii based on bite stage
  const shadowConfig = [
    { rx: 195, ry: 22, opacity: 0.75 }, // Stage 0
    { rx: 160, ry: 19, opacity: 0.70 }, // Stage 1
    { rx: 120, ry: 17, opacity: 0.65 }, // Stage 2
    { rx: 85,  ry: 15, opacity: 0.60 }, // Stage 3
    { rx: 50,  ry: 13, opacity: 0.50 }, // Stage 4
    { rx: 18,  ry: 7,  opacity: 0.18 }, // Stage 5
  ][stage];

  return (
    <div
      className={`relative w-full max-w-[460px] aspect-[16/9] mx-auto select-none transition-transform duration-200 ${
        isSquashed ? 'scale-x-[0.98] scale-y-[0.93] translate-y-1' : 'scale-100 translate-y-0'
      } ${className}`}
      aria-label={
        stage === 0
          ? "Whole grilled Mumbai panini sandwich"
          : stage === 5
          ? "Sandwich completely finished, empty plate"
          : `Grilled panini with ${stage} bites taken`
      }
      role="img"
    >
      <svg
        viewBox="0 0 500 270"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Ground shadow radial gradient */}
          <radialGradient id="counterGroundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0B0602" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#150B04" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#150B04" stopOpacity="0" />
          </radialGradient>

          {/* Gradients for Bread and Fillings */}
          <linearGradient id="biteBotCrustGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C47E38" />
            <stop offset="45%" stopColor="#8A4E1B" />
            <stop offset="100%" stopColor="#4A2508" />
          </linearGradient>

          <linearGradient id="biteBotCrumbGrad" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#F5DFB3" />
            <stop offset="50%" stopColor="#E9C587" />
            <stop offset="100%" stopColor="#D9A85B" />
          </linearGradient>

          <linearGradient id="biteChutneyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3C912B" />
            <stop offset="60%" stopColor="#2A6E1C" />
            <stop offset="100%" stopColor="#1E4E14" />
          </linearGradient>

          <linearGradient id="biteCheeseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF9E0" />
            <stop offset="45%" stopColor="#FFEA85" />
            <stop offset="100%" stopColor="#F5B927" />
          </linearGradient>

          <linearGradient id="biteTopPaniniGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9DF9C" />
            <stop offset="25%" stopColor="#E5A64C" />
            <stop offset="65%" stopColor="#B3651C" />
            <stop offset="100%" stopColor="#753508" />
          </linearGradient>

          <linearGradient id="biteButterGlaze" x1="0" y1="0" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#FFF2B8" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFE17D" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#C47E24" stopOpacity="0" />
          </linearGradient>

          {/* Organic Bite Clip Paths for each stage */}
          <clipPath id="biteClipStage0">
            <rect width="500" height="300" />
          </clipPath>

          <clipPath id="biteClipStage1">
            <path
              d="M 94 60 
                 L 406 60 
                 C 396 95, 390 120, 394 142 
                 C 388 162, 396 182, 412 210 
                 C 416 220, 410 238, 404 246
                 L 96 246 
                 C 90 238, 84 220, 90 205
                 C 96 182, 90 162, 86 142
                 C 82 120, 88 95, 94 60 Z"
            />
          </clipPath>

          <clipPath id="biteClipStage2">
            <path
              d="M 134 60 
                 L 366 60 
                 C 354 95, 348 122, 352 144 
                 C 346 165, 354 185, 368 214 
                 C 372 224, 366 238, 360 246
                 L 140 246 
                 C 132 238, 126 224, 132 208
                 C 138 185, 132 165, 128 144
                 C 124 122, 128 95, 134 60 Z"
            />
          </clipPath>

          <clipPath id="biteClipStage3">
            <path
              d="M 170 60 
                 L 330 60 
                 C 318 95, 314 122, 318 144 
                 C 312 165, 320 185, 332 214 
                 C 334 224, 328 238, 324 246
                 L 176 246 
                 C 168 238, 164 224, 170 208
                 C 176 185, 170 165, 166 144
                 C 162 122, 166 95, 170 60 Z"
            />
          </clipPath>

          <clipPath id="biteClipStage4">
            <path
              d="M 206 60 
                 L 294 60 
                 C 284 95, 280 122, 284 144 
                 C 278 165, 284 185, 294 214 
                 L 206 214 
                 C 202 200, 198 180, 204 162
                 C 208 144, 202 122, 206 60 Z"
            />
          </clipPath>
        </defs>

        {/* 1. Counter Contact Shadow (Grounded, transitions scale naturally with stage) */}
        <g id="sandwich-counter-shadow" className="transition-all duration-300">
          <ellipse
            cx="250"
            cy="246"
            rx={shadowConfig.rx}
            ry={shadowConfig.ry}
            fill="url(#counterGroundShadow)"
            opacity={shadowConfig.opacity}
          />
          {stage < 5 && (
            <ellipse
              cx="250"
              cy="244"
              rx={Math.max(15, shadowConfig.rx * 0.72)}
              ry={Math.max(6, shadowConfig.ry * 0.52)}
              fill="#0A0502"
              opacity="0.45"
            />
          )}
        </g>

        {/* 2. Main Sandwich Food Stack (Visible for stages 0, 1, 2, 3, 4) */}
        {stage < 5 && (
          <g
            id="sandwich-food-stack"
            clipPath={
              stage === 0
                ? "url(#biteClipStage0)"
                : stage === 1
                ? "url(#biteClipStage1)"
                : stage === 2
                ? "url(#biteClipStage2)"
                : stage === 3
                ? "url(#biteClipStage3)"
                : "url(#biteClipStage4)"
            }
          >
            {/* Bottom Bread Loaf */}
            <path
              d="M 55 178 C 55 148, 120 138, 250 138 C 380 138, 445 148, 445 178 C 445 210, 390 230, 250 230 C 110 230, 55 210, 55 178 Z"
              fill="url(#biteBotCrumbGrad)"
            />
            <path
              d="M 55 178 C 55 210, 110 230, 250 230 C 390 230, 445 210, 445 178 C 445 220, 380 245, 250 245 C 120 245, 55 220, 55 178 Z"
              fill="url(#biteBotCrustGrad)"
            />
            {/* Bottom Grill marks */}
            <g stroke="#613109" strokeWidth="4.5" strokeLinecap="round" opacity="0.35">
              <line x1="125" y1="175" x2="215" y2="225" />
              <line x1="185" y1="162" x2="290" y2="232" />
              <line x1="260" y1="158" x2="370" y2="228" />
              <line x1="330" y1="165" x2="405" y2="210" />
            </g>

            {/* Buttered Base Bed & Masala */}
            <path
              d="M 70 174 C 95 152, 165 144, 250 144 C 335 144, 405 152, 430 174 C 405 196, 345 212, 250 212 C 155 212, 95 196, 70 174 Z"
              fill="#E5A625"
              opacity="0.7"
            />
            <g fill="#5E3812" opacity="0.6">
              <circle cx="160" cy="165" r="1.5" />
              <circle cx="210" cy="168" r="1.5" />
              <circle cx="270" cy="162" r="1.3" />
              <circle cx="330" cy="166" r="1.5" />
            </g>

            {/* Emerald Green Mint Chutney */}
            <path
              d="M 75 172 C 98 152, 168 143, 250 143 C 332 143, 402 152, 425 172 C 405 194, 345 208, 250 208 C 155 208, 95 194, 75 172 Z"
              fill="url(#biteChutneyGrad)"
              opacity="0.95"
            />
            <path
              d="M 95 170 C 130 158, 205 152, 250 152 C 305 152, 375 160, 405 174 C 370 188, 315 196, 248 196 C 178 196, 122 188, 95 170 Z"
              fill="#4FB338"
              opacity="0.75"
            />

            {/* Turmeric Potato Rounds (Aloo) & Grilled Paneer */}
            <ellipse cx="140" cy="172" rx="42" ry="24" transform="rotate(-6 140 172)" fill="#E0A72B" stroke="#B87B10" strokeWidth="2" />
            <ellipse cx="230" cy="168" rx="46" ry="26" fill="#F0B533" stroke="#B87B10" strokeWidth="2" />
            <ellipse cx="320" cy="170" rx="44" ry="25" transform="rotate(8 320 170)" fill="#E5AC2E" stroke="#B87B10" strokeWidth="2" />

            {/* Grilled Paneer Cubes */}
            <g transform="rotate(8 245 160)">
              <rect x="225" y="150" width="44" height="22" rx="4" fill="#FAF5E8" stroke="#D19E52" strokeWidth="2" />
              <line x1="234" y1="154" x2="242" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
              <line x1="248" y1="154" x2="256" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="rotate(-6 185 162)">
              <rect x="168" y="152" width="38" height="20" rx="3.5" fill="#FAF5E8" stroke="#D19E52" strokeWidth="2" />
              <line x1="178" y1="156" x2="184" y2="168" stroke="#9E560F" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Vegetables (Crisp Cucumbers, Ripe Tomatoes, Capsicum) */}
            <g transform="rotate(-7 115 156)">
              <ellipse cx="115" cy="156" rx="38" ry="22" fill="#78B953" stroke="#3A701E" strokeWidth="3" />
              <ellipse cx="115" cy="156" rx="30" ry="16" fill="#A8DC7C" />
            </g>
            <g transform="rotate(6 375 154)">
              <ellipse cx="375" cy="154" rx="38" ry="22" fill="#78B953" stroke="#3A701E" strokeWidth="3" />
              <ellipse cx="375" cy="154" rx="30" ry="16" fill="#A8DC7C" />
            </g>

            {/* Tomatoes */}
            <g transform="rotate(-3 195 150)">
              <ellipse cx="195" cy="150" rx="46" ry="26" fill="#D63024" stroke="#8F140C" strokeWidth="2.5" />
              <ellipse cx="187" cy="143" rx="2" ry="1" fill="#FFD152" />
              <ellipse cx="212" cy="148" rx="2" ry="1" fill="#FFD152" />
            </g>
            <g transform="rotate(7 290 148)">
              <ellipse cx="290" cy="148" rx="48" ry="27" fill="#E3392D" stroke="#8F140C" strokeWidth="2.5" />
              <ellipse cx="282" cy="141" rx="2" ry="1" fill="#FFD152" />
            </g>

            {/* Green Capsicum strips */}
            <path d="M 140 142 C 160 135, 190 139, 175 152" stroke="#207A2B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M 320 138 C 350 133, 370 145, 355 157" stroke="#248A31" strokeWidth="4.5" strokeLinecap="round" fill="none" />

            {/* Molten Cheese Blanket with Organic Pulls & Drips */}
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
              fill="url(#biteCheeseGrad)"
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

            {/* Top Grilled Artisan Panini Loaf */}
            <path
              d="M 55 142 
                 C 55 85, 130 55, 250 55 
                 C 370 55, 445 85, 445 142 
                 C 445 175, 385 192, 250 192 
                 C 115 192, 55 175, 55 142 Z"
              fill="url(#biteTopPaniniGrad)"
            />
            {/* Butter Glaze sheen */}
            <path
              d="M 75 130 
                 C 75 95, 140 70, 250 70 
                 C 360 70, 425 95, 425 130 
                 C 390 110, 330 95, 250 95 
                 C 170 95, 110 110, 75 130 Z"
              fill="url(#biteButterGlaze)"
            />
            {/* Cast-Iron Grill Lines */}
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
        )}

        {/* 3. Artisan Exposed Bite Cross-Section Highlights (Rendered at cut edges) */}
        {stage === 1 && (
          <g id="bite-decorations-stage1" aria-hidden="true">
            {/* Left bite edge crumb & cheese pull */}
            <path
              d="M 94 85 C 88 115, 84 140, 88 165 C 92 185, 86 210, 94 225"
              stroke="#FCE3A6"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 86 142 Q 80 148 84 154" stroke="#F5B927" strokeWidth="3" strokeLinecap="round" />
            <circle cx="85" cy="168" r="2.5" fill="#3C912B" />

            {/* Right bite edge crumb & cheese pull */}
            <path
              d="M 406 85 C 398 115, 394 140, 398 165 C 402 185, 396 210, 404 225"
              stroke="#FCE3A6"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 396 144 Q 402 150 398 158" stroke="#F5B927" strokeWidth="3" strokeLinecap="round" />
            <circle cx="397" cy="166" r="2.5" fill="#D63024" />
          </g>
        )}

        {stage === 2 && (
          <g id="bite-decorations-stage2" aria-hidden="true">
            {/* Left bite deeper cross-section */}
            <path
              d="M 134 80 C 126 115, 122 142, 128 168 C 132 190, 126 215, 134 235"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 126 140 Q 118 147 122 156" stroke="#F5B927" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="125" cy="164" r="3" fill="#E0A72B" />

            {/* Right bite deeper cross-section */}
            <path
              d="M 366 80 C 356 115, 350 142, 356 168 C 360 190, 354 215, 362 235"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 354 142 Q 362 150 358 158" stroke="#F5B927" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="356" cy="162" r="3" fill="#3C912B" />
          </g>
        )}

        {stage === 3 && (
          <g id="bite-decorations-stage3" aria-hidden="true">
            {/* Left bite ~60% cross-section */}
            <path
              d="M 170 75 C 162 110, 158 140, 164 168 C 168 190, 162 215, 170 236"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 160 138 Q 150 146 156 156" stroke="#F5B927" strokeWidth="4" strokeLinecap="round" />
            <circle cx="162" cy="166" r="3" fill="#D63024" />

            {/* Right bite ~60% cross-section */}
            <path
              d="M 330 75 C 320 110, 314 140, 320 168 C 324 190, 318 215, 326 236"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 318 140 Q 328 148 322 158" stroke="#F5B927" strokeWidth="4" strokeLinecap="round" />
            <circle cx="320" cy="164" r="3" fill="#E0A72B" />
          </g>
        )}

        {stage === 4 && (
          <g id="bite-decorations-stage4" aria-hidden="true">
            {/* Left bite of center piece */}
            <path
              d="M 206 72 C 198 105, 194 135, 200 162 C 204 185, 198 210, 206 226"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 196 142 Q 186 150 192 160" stroke="#F5B927" strokeWidth="4" strokeLinecap="round" />

            {/* Right bite of center piece */}
            <path
              d="M 294 72 C 284 105, 278 135, 284 162 C 288 185, 282 210, 290 226"
              stroke="#FCE3A6"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 282 144 Q 292 152 286 162" stroke="#F5B927" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* 4. Natural Golden Crumbs on Counter Surface */}
        {stage >= 1 && (
          <g id="counter-crumbs" aria-hidden="true">
            {/* Crumb pair 1 (left side) */}
            <circle cx="98" cy="247" r="2" fill="#E5A64C" />
            <circle cx="106" cy="250" r="1.5" fill="#8A4E1B" />

            {/* Crumb pair 2 (right side) */}
            <circle cx="402" cy="247" r="2.2" fill="#E5A64C" />
            <circle cx="392" cy="250" r="1.4" fill="#8A4E1B" />
          </g>
        )}

        {stage >= 2 && (
          <g id="counter-crumbs-stage2" aria-hidden="true">
            <circle cx="138" cy="248" r="2" fill="#F5DFB3" />
            <circle cx="146" cy="251" r="1.6" fill="#C47E38" />
            <circle cx="362" cy="248" r="2" fill="#F5DFB3" />
            <circle cx="352" cy="250" r="1.5" fill="#C47E38" />
          </g>
        )}

        {stage >= 3 && (
          <g id="counter-crumbs-stage3" aria-hidden="true">
            <circle cx="178" cy="249" r="2.2" fill="#E5A64C" />
            <circle cx="322" cy="249" r="2" fill="#E5A64C" />
          </g>
        )}

        {stage >= 4 && (
          <g id="counter-crumbs-stage4" aria-hidden="true">
            <circle cx="218" cy="249" r="2.4" fill="#F5B927" />
            <circle cx="282" cy="249" r="2.2" fill="#F5B927" />
          </g>
        )}

        {stage === 5 && (
          <g id="counter-crumbs-final" aria-hidden="true" className="animate-fade-in">
            {/* Final resting delicate crumbs on the clean counter */}
            <circle cx="240" cy="247" r="2.5" fill="#E5A64C" />
            <circle cx="248" cy="249" r="1.8" fill="#F5B927" />
            <circle cx="258" cy="248" r="2.2" fill="#C47E38" />
            <circle cx="264" cy="246" r="1.5" fill="#8A4E1B" />
          </g>
        )}
      </svg>
    </div>
  );
};
