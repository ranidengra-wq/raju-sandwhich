import React, { useEffect, useRef, useState } from 'react';

interface LunchBreakRouteIllustrationProps {
  reducedMotion?: boolean;
}

export const LunchBreakRouteIllustration: React.FC<LunchBreakRouteIllustrationProps> = ({
  reducedMotion = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  // Animation state (0 to 1 progress)
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Viewport intersection observer (starts/pauses based on visibility)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Main animation loop (approx 7.0s cycle)
  useEffect(() => {
    if (reducedMotion || !isVisible) return;

    let animFrameId: number;
    let lastTime = performance.now();
    const cycleDuration = 7000; // 7.0 seconds per complete story loop

    const step = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      setProgress(prev => {
        const next = prev + delta / cycleDuration;
        return next >= 1 ? 0 : next;
      });

      animFrameId = requestAnimationFrame(step);
    };

    animFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrameId);
  }, [reducedMotion, isVisible]);

  // Route path definition
  // Starts at (50, 82), peaks and dips to (230, 82), then to (410, 82)
  const routePathD = 'M 50 82 C 120 32, 165 125, 230 82 C 295 38, 340 130, 410 82';

  // Calculate position and posture along the route path
  const getPersonState = () => {
    // Reduced motion fallback: static at Sandwich Break
    if (reducedMotion) {
      return {
        x: 230,
        y: 82,
        tilt: 0,
        bob: 0,
        leftLegAngle: 0,
        rightLegAngle: 0,
        leftArmAngle: 0,
        rightArmAngle: -25,
        isEating: true,
        isThumbsUp: false,
        fade: 1
      };
    }

    const pathEl = pathRef.current;
    const totalLen = pathEl ? pathEl.getTotalLength() : 380;
    const midLen = totalLen * 0.5;

    const p = progress;
    let distance = 0;
    let tilt = 0;
    let bob = 0;
    let leftLegAngle = 0;
    let rightLegAngle = 0;
    let leftArmAngle = 0;
    let rightArmAngle = 0;
    let isEating = false;
    let isThumbsUp = false;
    let fade = 1;

    // ──────────────────────────────────────────────
    // Phase 1: 0% – 20% (At "Your Day" — idle preparation)
    // ──────────────────────────────────────────────
    if (p < 0.20) {
      distance = 0;
      const sub = p / 0.20;
      bob = Math.sin(sub * Math.PI * 4) * 0.8;
      leftArmAngle = Math.sin(sub * Math.PI * 2) * 5;
      rightArmAngle = -Math.sin(sub * Math.PI * 2) * 5;
    }
    // ──────────────────────────────────────────────
    // Phase 2: 20% – 45% (Walking: "Your Day" -> "Sandwich Break")
    // ──────────────────────────────────────────────
    else if (p < 0.45) {
      const sub = (p - 0.20) / (0.45 - 0.20);
      distance = sub * midLen;
      // 5 full strides
      const stride = sub * 5 * Math.PI * 2;
      leftLegAngle = Math.sin(stride) * 24;
      rightLegAngle = -Math.sin(stride) * 24;
      leftArmAngle = -Math.sin(stride) * 22;
      rightArmAngle = Math.sin(stride) * 22;
      bob = Math.abs(Math.sin(stride)) * 2;
    }
    // ──────────────────────────────────────────────
    // Phase 3: 45% – 60% (Sandwich Break: stopping, eating parcel)
    // Hold time ~ 1.05s
    // ──────────────────────────────────────────────
    else if (p < 0.60) {
      distance = midLen;
      const sub = (p - 0.45) / (0.60 - 0.45);
      isEating = true;
      leftLegAngle = 0;
      rightLegAngle = 0;
      leftArmAngle = 5;
      // Raising sandwich parcel to mouth & small nibbles
      if (sub < 0.3) {
        rightArmAngle = -10 - (sub / 0.3) * 35; // arm lifts
      } else if (sub < 0.8) {
        rightArmAngle = -45 + Math.sin((sub - 0.3) * Math.PI * 8) * 4; // nibble
        bob = Math.abs(Math.sin((sub - 0.3) * Math.PI * 8)) * 0.8;
      } else {
        rightArmAngle = -45 + ((sub - 0.8) / 0.2) * 30; // arm lowers slightly
      }
    }
    // ──────────────────────────────────────────────
    // Phase 4: 60% – 85% (Walking: "Sandwich Break" -> "Back to Day")
    // ──────────────────────────────────────────────
    else if (p < 0.85) {
      const sub = (p - 0.60) / (0.85 - 0.60);
      distance = midLen + sub * (totalLen - midLen);
      const stride = sub * 5 * Math.PI * 2;
      leftLegAngle = Math.sin(stride) * 24;
      rightLegAngle = -Math.sin(stride) * 24;
      leftArmAngle = -Math.sin(stride) * 22;
      rightArmAngle = Math.sin(stride) * 22;
      bob = Math.abs(Math.sin(stride)) * 2;
    }
    // ──────────────────────────────────────────────
    // Phase 5: 85% – 100% (Back to Day: arrived & energized wave)
    // ──────────────────────────────────────────────
    else {
      distance = totalLen;
      const sub = (p - 0.85) / (0.15);
      leftLegAngle = 0;
      rightLegAngle = 0;
      isThumbsUp = true;
      if (sub < 0.7) {
        rightArmAngle = -50 - Math.sin(sub * Math.PI * 3) * 8; // happy raised hand
        bob = Math.sin(sub * Math.PI * 3) * 1.2;
      } else {
        rightArmAngle = -50;
        // Smooth loop reset fade in last 4%
        fade = Math.max(0, 1 - (sub - 0.7) / 0.3);
      }
    }

    // Exact coordinate from the real SVG path
    let x = 50;
    let y = 82;
    if (pathEl) {
      const pt = pathEl.getPointAtLength(distance);
      x = pt.x;
      y = pt.y;

      // Calculate tangent angle for slight natural tilt
      const nextPt = pathEl.getPointAtLength(Math.min(totalLen, distance + 3));
      const rawAngle = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;
      // Clamp tilt so character doesn't tilt excessively
      tilt = Math.max(-14, Math.min(14, rawAngle * 0.45));
    } else {
      // Fallback interpolation if path element is not yet attached
      const t = progress;
      x = 50 + t * 360;
      y = 82 + Math.sin(t * Math.PI * 2) * 25;
    }

    return {
      x,
      y,
      tilt,
      bob,
      leftLegAngle,
      rightLegAngle,
      leftArmAngle,
      rightArmAngle,
      isEating,
      isThumbsUp,
      fade
    };
  };

  const person = getPersonState();

  return (
    <div ref={containerRef} className="relative w-full my-6 py-2" aria-hidden="true">
      <svg
        viewBox="0 0 460 160"
        className="w-full h-auto overflow-visible select-none drop-shadow-sm"
      >
        <defs>
          {/* Subtle soft glow for energized celebration */}
          <radialGradient id="rechargeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDCC6E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FDCC6E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Golden Curved Dashed Route (Source of truth path) */}
        <path
          ref={pathRef}
          id="lunchBreakRoute"
          d={routePathD}
          fill="none"
          stroke="#FDCC6E"
          strokeWidth="3.5"
          strokeDasharray="7 5"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* 2. Three Route Markers (Simpler circular markers with clear labels) */}
        {/* Anchor 1: Your Day (College / Office) */}
        <g transform="translate(50, 82)">
          <circle cx="0" cy="0" r="14" fill="#FDCC6E" />
          <circle cx="0" cy="0" r="6" fill="#265121" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="bold"
            className="tracking-tight"
          >
            1. Your Day
          </text>
          <text
            x="0"
            y="26"
            textAnchor="middle"
            fill="#FDCC6E"
            fontSize="10"
            opacity="0.85"
            fontWeight="500"
          >
            College / Office
          </text>
        </g>

        {/* Anchor 2: Sandwich Break (Raju Gupshup) */}
        <g transform="translate(230, 82)">
          <circle cx="0" cy="0" r="16" fill="#FDCC6E" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="7" fill="#265121" />
          <text
            x="0"
            y="-30"
            textAnchor="middle"
            fill="#FDCC6E"
            fontSize="13"
            fontWeight="900"
            className="tracking-tight"
          >
            2. Sandwich Break
          </text>
          <text
            x="0"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="bold"
          >
            Raju Gupshup
          </text>
        </g>

        {/* Anchor 3: Back to Day (Recharged) */}
        <g transform="translate(410, 82)">
          <circle cx="0" cy="0" r="14" fill="#FDCC6E" />
          <circle cx="0" cy="0" r="6" fill="#265121" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="bold"
            className="tracking-tight"
          >
            3. Back to Day
          </text>
          <text
            x="0"
            y="26"
            textAnchor="middle"
            fill="#FDCC6E"
            fontSize="10"
            opacity="0.85"
            fontWeight="500"
          >
            Recharged
          </text>
        </g>

        {/* 3. Small Animated Flat Illustrated Person travelling along the Route */}
        <g
          transform={`translate(${person.x}, ${person.y - person.bob}) rotate(${person.tilt})`}
          opacity={person.fade}
          className="transition-opacity duration-200 pointer-events-none"
        >
          {/* Subtle foot contact shadow */}
          <ellipse cx="0" cy="1" rx="6" ry="2" fill="#152613" opacity="0.4" />

          {/* Back Leg (Left Leg) */}
          <g
            transform={`translate(-2, -12) rotate(${person.leftLegAngle})`}
            style={{ transformOrigin: '0px 0px' }}
          >
            {/* Trousers */}
            <path
              d="M -1 0 L 1 0 L 0.5 11 L -1 11 Z"
              fill="#1F361C"
            />
            {/* Shoe */}
            <path
              d="M -1.5 10.5 L 2.5 10.5 Q 3.5 11 3.5 12.5 L -2 12.5 Z"
              fill="#3B2215"
            />
          </g>

          {/* Back Arm (Left Arm) */}
          <g
            transform={`translate(-1, -22) rotate(${person.leftArmAngle})`}
            style={{ transformOrigin: '0px 0px' }}
          >
            <path
              d="M -1 0 L 1 0 L 1 8 L -1 8 Z"
              fill="#265121"
            />
            <circle cx="0" cy="9" r="1.5" fill="#E8AF7A" />
          </g>

          {/* Torso / Casual Shirt */}
          <g transform="translate(0, -13)">
            {/* Pants top */}
            <rect x="-3" y="0" width="6" height="3" rx="1" fill="#1F361C" />

            {/* Casual Shirt (Cream / Mustard yellow with collar) */}
            <path
              d="M -3.5 -9 L 3.5 -9 Q 4.5 -4 3.5 1 L -3.5 1 Q -4.5 -4 -3.5 -9 Z"
              fill="#FFF8ED"
              stroke="#FDCC6E"
              strokeWidth="0.8"
            />

            {/* Crossbody Sling Bag Strap & Bag */}
            <line x1="-3.5" y1="-8" x2="3" y2="0" stroke="#4D3726" strokeWidth="1.2" />
            <rect x="-6" y="-6" width="3.5" height="5" rx="1" fill="#4D3726" />
          </g>

          {/* Head, Hair & Cheerful Face */}
          <g transform="translate(0, -23)">
            {/* Neck */}
            <rect x="-1" y="-2" width="2" height="2" fill="#E8AF7A" />

            {/* Head */}
            <circle cx="1" cy="-6" r="4.5" fill="#E8AF7A" />

            {/* Eye (facing right) */}
            <circle cx="3" cy="-6.5" r="0.7" fill="#3B2215" />

            {/* Friendly smile profile */}
            <path d="M 2.2 -4.8 Q 3.5 -4.5 4 -5.5" stroke="#7A3914" strokeWidth="0.6" fill="none" />

            {/* College student side-swept hair / cap shape */}
            <path
              d="M -2.5 -8 Q 1 -11.5 5.5 -8 Q 6 -5.5 4 -5 Q 2 -8 -2 -7 Z"
              fill="#2D1A10"
            />
          </g>

          {/* Front Leg (Right Leg) */}
          <g
            transform={`translate(2, -12) rotate(${person.rightLegAngle})`}
            style={{ transformOrigin: '0px 0px' }}
          >
            {/* Trousers */}
            <path
              d="M -1 0 L 1 0 L 0.5 11 L -1 11 Z"
              fill="#2A4826"
            />
            {/* Shoe */}
            <path
              d="M -1.5 10.5 L 3.5 10.5 Q 4.5 11 4.5 12.5 L -2 12.5 Z"
              fill="#3B2215"
            />
          </g>

          {/* Front Arm (Right Arm) & Hand / Parcel Action */}
          <g
            transform={`translate(1.5, -22) rotate(${person.rightArmAngle})`}
            style={{ transformOrigin: '0px 0px' }}
          >
            {/* Shirt sleeve */}
            <path
              d="M -1 0 L 1 0 L 1 8 L -1 8 Z"
              fill="#FFF8ED"
              stroke="#FDCC6E"
              strokeWidth="0.6"
            />
            {/* Hand */}
            <circle cx="0" cy="9" r="1.5" fill="#E8AF7A" />

            {/* Raju Gupshup Sandwich Parcel (Appears during sandwich break & back to day) */}
            {(person.isEating || progress >= 0.45) && (
              <g transform="translate(1, 8.5)">
                {/* Triangular freshly wrapped sandwich parcel */}
                <polygon
                  points="-1,0 6,-3 5,4"
                  fill="#FDCC6E"
                  stroke="#4D3726"
                  strokeWidth="0.7"
                />
                {/* Green wrapper paper edge */}
                <line x1="1" y1="2" x2="4" y2="-1" stroke="#265121" strokeWidth="1.2" />
              </g>
            )}

            {/* Thumbs-up / victory hand gesture when back to day */}
            {person.isThumbsUp && (
              <g transform="translate(1.5, 7.5)">
                <path
                  d="M 0 0 L 2 -3 L 3 -2.5 L 1.5 1 Z"
                  fill="#E8AF7A"
                />
              </g>
            )}
          </g>

          {/* Flavor hearts/sparkles when enjoying sandwich at Sandwich Break */}
          {person.isEating && (
            <g transform="translate(8, -26)">
              <circle cx="0" cy="-2" r="1" fill="#FDCC6E" />
              <path
                d="M 4 -5 Q 5 -7 6 -6 Q 7 -7 8 -5 Q 6 -3 6 -1 Z"
                fill="#FDCC6E"
                opacity="0.85"
                transform="scale(0.8)"
              />
            </g>
          )}

          {/* Energized sparkle star when recharged at Back to Day */}
          {person.isThumbsUp && (
            <g transform="translate(0, -34)">
              <circle cx="0" cy="0" r="12" fill="url(#rechargeGlow)" />
              {/* 4-point golden sparkle */}
              <path
                d="M 0 -6 Q 0 0 6 0 Q 0 0 0 6 Q 0 0 -6 0 Q 0 0 0 -6 Z"
                fill="#FFFFFF"
                opacity="0.9"
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
