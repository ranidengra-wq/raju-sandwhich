import React, { useEffect, useRef, useState } from 'react';

interface CounterRoutineIllustrationProps {
  reducedMotion?: boolean;
}

// Explicit Parcel State Machine defined in Section 8 of specification
type ParcelState =
  | 'PARCEL_IN_STAFF_HAND'
  | 'PARCEL_ON_COUNTER'
  | 'PARCEL_IN_CUSTOMER_HAND'
  | 'PARCEL_DELIVERED'
  | 'PARCEL_RESETTING';

// Total timeline duration: 10.0 seconds deterministic loop
const TOTAL_DURATION_SEC = 10.0;

// Named stage anchor coordinates (in fixed 400x220 stage space)
// staffRest: x: 152, y: 102
// staffParcelStart: x: 156, y: 96
// parcelCounterPosition: x: 138, y: 118 (resting flat on counter surface at y=132)
// customerEntry: x: 440 (outside right card boundary)
// customerPickup: x: 268 (right side of counter)
// customerExit: x: 440 (outside right card boundary)
const ANCHORS = {
  staffParcelStart: { x: 156, y: 96 },
  parcelCounter: { x: 138, y: 118 },
  customerEntryX: 440,
  customerPickupX: 268,
  customerExitX: 440,
};

// Smooth easing helpers
const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number): number =>
  1 - Math.pow(1 - t, 3);

const easeOutQuad = (t: number): number =>
  1 - (1 - t) * (1 - t);

const clamp = (val: number, min: number, max: number): number =>
  Math.min(Math.max(val, min), max);

export const CounterRoutineIllustration: React.FC<CounterRoutineIllustrationProps> = ({
  reducedMotion = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // SVG direct element references for 60fps/120fps deterministic manipulation
  const staffTorsoRef = useRef<SVGGElement>(null);
  const staffArmRef = useRef<SVGGElement>(null);
  const singleParcelRef = useRef<SVGGElement>(null);
  const customerGroupRef = useRef<SVGGElement>(null);
  const customerBobRef = useRef<SVGGElement>(null);
  const customerLegLeftRef = useRef<SVGRectElement>(null);
  const customerLegRightRef = useRef<SVGRectElement>(null);
  const customerArmRef = useRef<SVGGElement>(null);
  const customerTrailArmRef = useRef<SVGPathElement>(null);
  const decorativeSteamRef = useRef<SVGGElement>(null);

  // State tracker
  const [, setParcelState] = useState<ParcelState>('PARCEL_IN_STAFF_HAND');

  // Accessible reduced motion state selector (1: Staff with parcel, 2: On counter, 3: Customer holding parcel)
  const [reducedState, setReducedState] = useState<1 | 2 | 3>(2);

  useEffect(() => {
    if (reducedMotion) return;

    let animationFrameId: number;
    let isIntersecting = true;
    let startTime: number | null = null;
    let pausedOffset = 0;

    // Viewport intersection observer to pause loop when scrolled away
    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          startTime = performance.now() - (pausedOffset * 1000);
          animationFrameId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    /**
     * Master Deterministic Animation Clock (0.0 to 10.0 seconds)
     */
    const tick = (now: number) => {
      if (!isIntersecting) return;

      if (startTime === null) {
        startTime = now;
      }

      const elapsedSec = ((now - startTime) / 1000) % TOTAL_DURATION_SEC;
      pausedOffset = elapsedSec;
      const t = elapsedSec;

      // ─────────────────────────────────────────────────────────────
      // 1. DECORATIVE STEAM (Panini Press)
      // ─────────────────────────────────────────────────────────────
      if (decorativeSteamRef.current) {
        const steamPhase = (t * 1.5) % 1.0;
        const steamY = -steamPhase * 10;
        const steamOpacity = steamPhase < 0.2 ? steamPhase * 3 : (1 - steamPhase) * 0.7;
        decorativeSteamRef.current.setAttribute('transform', `translate(0, ${steamY.toFixed(1)})`);
        decorativeSteamRef.current.setAttribute('opacity', steamOpacity.toFixed(2));
      }

      // ─────────────────────────────────────────────────────────────
      // 2. TIMELINE PHASES & STATE MACHINE
      // ─────────────────────────────────────────────────────────────
      let currentParcelState: ParcelState = 'PARCEL_IN_STAFF_HAND';

      // STAFF MEMBER LOGIC
      let staffLean = 0;
      let staffArmAngle = 0;

      if (t >= 0.8 && t < 1.6) {
        const p = easeInOutCubic((t - 0.8) / 0.8);
        staffLean = p * 2.2;
        staffArmAngle = p * 32;
      } else if (t >= 1.6 && t < 2.0) {
        staffLean = 2.2;
        staffArmAngle = 32;
      } else if (t >= 2.0 && t < 2.4) {
        const p = easeOutCubic((t - 2.0) / 0.4);
        staffLean = (1 - p) * 2.2;
        staffArmAngle = (1 - p) * 32;
      } else {
        staffLean = 0;
        staffArmAngle = 0;
      }

      if (staffTorsoRef.current) {
        staffTorsoRef.current.setAttribute(
          'transform',
          `rotate(${staffLean.toFixed(1)}, 152, 134)`
        );
      }
      if (staffArmRef.current) {
        staffArmRef.current.setAttribute(
          'transform',
          `rotate(${staffArmAngle.toFixed(1)}, 168, 86)`
        );
      }

      // CUSTOMER LOGIC
      let customerX = ANCHORS.customerEntryX;
      let customerVisible = false;
      let isWalking = false;
      let walkPhase = 0;
      let customerArmAngle = 0;
      let customerLean = 0;
      let facingDirection: 'left' | 'right' = 'left';

      if (t < 2.4) {
        // Customer waiting outside
        customerVisible = false;
        customerX = ANCHORS.customerEntryX;
        facingDirection = 'left';
      } else if (t >= 2.4 && t < 4.3) {
        // Walking in from right toward counter
        customerVisible = true;
        isWalking = true;
        facingDirection = 'left';
        const p = (t - 2.4) / 1.9;
        const easedP = easeOutQuad(p);
        customerX = ANCHORS.customerEntryX - easedP * (ANCHORS.customerEntryX - ANCHORS.customerPickupX);
        walkPhase = p * Math.PI * 8;
      } else if (t >= 4.3 && t < 4.7) {
        // Paused at pickup point
        customerVisible = true;
        isWalking = false;
        facingDirection = 'left';
        customerX = ANCHORS.customerPickupX;
      } else if (t >= 4.7 && t < 5.4) {
        // Reaching and picking up parcel
        customerVisible = true;
        isWalking = false;
        facingDirection = 'left';
        customerX = ANCHORS.customerPickupX;
        const p = (t - 4.7) / 0.7;
        if (p < 0.45) {
          const reachP = easeOutCubic(p / 0.45);
          customerArmAngle = -reachP * 28;
          customerLean = reachP * 3.5;
        } else {
          const returnP = easeOutCubic((p - 0.45) / 0.55);
          customerArmAngle = -28 + returnP * 16;
          customerLean = 3.5 - returnP * 3.5;
        }
      } else if (t >= 5.4 && t < 5.7) {
        // Holding parcel visibly at chest
        customerVisible = true;
        isWalking = false;
        facingDirection = 'left';
        customerX = ANCHORS.customerPickupX;
        customerArmAngle = -12;
      } else if (t >= 5.7 && t < 7.4) {
        // Walking out toward right with parcel
        customerVisible = true;
        isWalking = true;
        facingDirection = 'right';
        const p = (t - 5.7) / 1.7;
        const easedP = p * p * 0.2 + p * 0.8;
        customerX = ANCHORS.customerPickupX + easedP * (ANCHORS.customerExitX - ANCHORS.customerPickupX);
        walkPhase = p * Math.PI * 7;
        customerArmAngle = -12;
      } else {
        // Fully outside card
        customerVisible = false;
        customerX = ANCHORS.customerExitX;
      }

      if (customerGroupRef.current) {
        customerGroupRef.current.style.display = customerVisible ? 'block' : 'none';
        if (facingDirection === 'left') {
          customerGroupRef.current.setAttribute(
            'transform',
            `translate(${customerX.toFixed(1)}, 0)`
          );
        } else {
          // Mirrored to face right when exiting
          customerGroupRef.current.setAttribute(
            'transform',
            `translate(${(customerX + 62).toFixed(1)}, 0) scale(-1, 1)`
          );
        }
      }

      if (customerBobRef.current) {
        const bobY = isWalking ? Math.abs(Math.sin(walkPhase * 2)) * 1.6 : 0;
        customerBobRef.current.setAttribute(
          'transform',
          `translate(0, ${-bobY.toFixed(1)}) rotate(${-customerLean.toFixed(1)}, 28, 130)`
        );
      }

      if (customerLegLeftRef.current && customerLegRightRef.current) {
        const legSwing = isWalking ? Math.sin(walkPhase) * 16 : 0;
        customerLegLeftRef.current.setAttribute(
          'transform',
          `rotate(${legSwing.toFixed(1)}, 18, 130)`
        );
        customerLegRightRef.current.setAttribute(
          'transform',
          `rotate(${-legSwing.toFixed(1)}, 34, 130)`
        );
      }

      if (customerArmRef.current) {
        customerArmRef.current.setAttribute(
          'transform',
          `rotate(${customerArmAngle.toFixed(1)}, 16, 86)`
        );
      }

      if (customerTrailArmRef.current) {
        const trailSwing = isWalking ? -Math.sin(walkPhase) * 12 : 0;
        customerTrailArmRef.current.setAttribute(
          'transform',
          `rotate(${trailSwing.toFixed(1)}, 44, 86)`
        );
      }

      // ─────────────────────────────────────────────────────────────
      // 3. EXACT PARCEL STATE MACHINE & COORDINATES
      // ─────────────────────────────────────────────────────────────
      // Only ONE parcel in the stage. Default fallback: staff hand (never 0,0)
      let parcelX = ANCHORS.staffParcelStart.x;
      let parcelY = ANCHORS.staffParcelStart.y;
      let parcelOpacity = 1;

      if (t < 0.8) {
        currentParcelState = 'PARCEL_IN_STAFF_HAND';
        parcelX = ANCHORS.staffParcelStart.x;
        parcelY = ANCHORS.staffParcelStart.y;
        parcelOpacity = 1;
      } else if (t >= 0.8 && t < 1.6) {
        currentParcelState = 'PARCEL_IN_STAFF_HAND';
        const p = easeInOutCubic((t - 0.8) / 0.8);
        parcelX = ANCHORS.staffParcelStart.x + p * (ANCHORS.parcelCounter.x - ANCHORS.staffParcelStart.x);
        parcelY = ANCHORS.staffParcelStart.y + p * (ANCHORS.parcelCounter.y - ANCHORS.staffParcelStart.y);
        parcelOpacity = 1;
      } else if (t >= 1.6 && t < 2.0) {
        currentParcelState = 'PARCEL_ON_COUNTER';
        const settleP = (t - 1.6) / 0.4;
        const settleOffset = Math.sin(settleP * Math.PI) * 1.5;
        parcelX = ANCHORS.parcelCounter.x;
        parcelY = ANCHORS.parcelCounter.y + settleOffset;
        parcelOpacity = 1;
      } else if (t >= 2.0 && t < 4.7) {
        currentParcelState = 'PARCEL_ON_COUNTER';
        parcelX = ANCHORS.parcelCounter.x;
        parcelY = ANCHORS.parcelCounter.y;
        parcelOpacity = 1;
      } else if (t >= 4.7 && t < 5.0) {
        currentParcelState = 'PARCEL_ON_COUNTER';
        parcelX = ANCHORS.parcelCounter.x;
        parcelY = ANCHORS.parcelCounter.y;
        parcelOpacity = 1;
      } else if (t >= 5.0 && t < 5.4) {
        currentParcelState = 'PARCEL_IN_CUSTOMER_HAND';
        const liftP = easeOutCubic((t - 5.0) / 0.4);
        const targetParcelX = customerX - 22;
        const targetParcelY = 106;
        parcelX = ANCHORS.parcelCounter.x + liftP * (targetParcelX - ANCHORS.parcelCounter.x);
        parcelY = ANCHORS.parcelCounter.y + liftP * (targetParcelY - ANCHORS.parcelCounter.y);
        parcelOpacity = 1;
      } else if (t >= 5.4 && t < 5.7) {
        currentParcelState = 'PARCEL_IN_CUSTOMER_HAND';
        parcelX = customerX - 22;
        parcelY = 106;
        parcelOpacity = 1;
      } else if (t >= 5.7 && t < 7.4) {
        currentParcelState = 'PARCEL_IN_CUSTOMER_HAND';
        // When turned to exit right, parcel stays held in front
        parcelX = customerX + 34;
        parcelY = 106;
        parcelOpacity = 1;
      } else if (t >= 7.4 && t < 8.2) {
        currentParcelState = 'PARCEL_DELIVERED';
        parcelX = ANCHORS.staffParcelStart.x;
        parcelY = ANCHORS.staffParcelStart.y;
        parcelOpacity = 0;
      } else if (t >= 8.2 && t < 9.0) {
        currentParcelState = 'PARCEL_RESETTING';
        parcelX = ANCHORS.staffParcelStart.x;
        parcelY = ANCHORS.staffParcelStart.y;
        const fadeP = clamp((t - 8.2) / 0.35, 0, 1);
        parcelOpacity = fadeP;
      } else {
        currentParcelState = 'PARCEL_IN_STAFF_HAND';
        parcelX = ANCHORS.staffParcelStart.x;
        parcelY = ANCHORS.staffParcelStart.y;
        parcelOpacity = 1;
      }

      if (singleParcelRef.current) {
        singleParcelRef.current.setAttribute(
          'transform',
          `translate(${parcelX.toFixed(1)}, ${parcelY.toFixed(1)})`
        );
        singleParcelRef.current.setAttribute('opacity', parcelOpacity.toFixed(2));
      }

      setParcelState(currentParcelState);

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  // ─────────────────────────────────────────────────────────────────────────
  // REDUCED MOTION VIEW: 3 Stable States (Accessible, clean, no motion)
  // ─────────────────────────────────────────────────────────────────────────
  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className="animation-stage relative w-full flex flex-col items-center justify-center select-none py-1 overflow-hidden"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {/* State Toggle for Reduced Motion */}
        <div className="flex items-center gap-1.5 mb-2 z-20">
          <button
            onClick={() => setReducedState(1)}
            className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
              reducedState === 1
                ? 'bg-[#FDCC6E] text-[#4D3726] font-bold shadow-sm'
                : 'bg-[#265121] text-[#FDCC6E]/80 border border-[#FDCC6E]/30 hover:bg-[#FDCC6E]/20'
            }`}
          >
            1. Staff Preparing
          </button>
          <button
            onClick={() => setReducedState(2)}
            className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
              reducedState === 2
                ? 'bg-[#FDCC6E] text-[#4D3726] font-bold shadow-sm'
                : 'bg-[#265121] text-[#FDCC6E]/80 border border-[#FDCC6E]/30 hover:bg-[#FDCC6E]/20'
            }`}
          >
            2. On Counter
          </button>
          <button
            onClick={() => setReducedState(3)}
            className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
              reducedState === 3
                ? 'bg-[#FDCC6E] text-[#4D3726] font-bold shadow-sm'
                : 'bg-[#265121] text-[#FDCC6E]/80 border border-[#FDCC6E]/30 hover:bg-[#FDCC6E]/20'
            }`}
          >
            3. Parcel Picked Up
          </button>
        </div>

        <svg
          viewBox="0 0 400 220"
          className="w-full max-w-[420px] h-auto drop-shadow-md overflow-hidden"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Canopy Frame */}
          <path
            d="M 35 180 L 35 70 C 35 30, 275 30, 275 70 L 275 180"
            stroke="#FDCC6E"
            strokeWidth="2"
            opacity="0.2"
          />

          {/* Staff Member */}
          <g id="staff-character-static">
            <rect x="138" y="128" width="28" height="35" rx="2" fill="#1F2937" />
            <path
              d="M 132 82 L 172 82 L 169 135 L 135 135 Z"
              fill="#FDCC6E"
              stroke="#E5B252"
              strokeWidth="1"
            />
            <text
              x="152"
              y="102"
              fill="#382414"
              fontSize="5.2"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              textAnchor="middle"
              letterSpacing="0.5"
            >
              RAJU GUPSHUP
            </text>
            <rect x="149" y="74" width="6" height="8" rx="1.5" fill="#DE9E6C" />
            <circle cx="152" cy="62" r="12" fill="#DE9E6C" />
            <path
              d="M 140 62 C 140 50, 164 50, 164 62 C 160 56, 144 56, 140 62 Z"
              fill="#382414"
            />
            <circle cx="155" cy="62" r="1.3" fill="#382414" />
            <circle cx="148" cy="62" r="1.2" fill="#382414" />
            <path
              d="M 152 67 Q 155 70 158 67"
              stroke="#382414"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Arms */}
            <path
              d="M 133 84 Q 126 102 132 116"
              stroke="#FDCC6E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d={
                reducedState === 1
                  ? "M 170 84 Q 176 100 172 112"
                  : "M 170 84 Q 174 98 170 110"
              }
              stroke="#FDCC6E"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          {/* Counter Top & Equipment */}
          <g id="counter-static">
            <rect
              x="20"
              y="132"
              width="270"
              height="44"
              rx="4"
              fill="#1C3E18"
              stroke="#FDCC6E"
              strokeWidth="2"
            />
            <line x1="20" y1="134" x2="290" y2="134" stroke="#FDCC6E" strokeWidth="1.5" />
            <rect
              x="36"
              y="102"
              width="64"
              height="30"
              rx="3"
              fill="#3D2010"
              stroke="#FDCC6E"
              strokeWidth="1.8"
            />
            <line x1="36" y1="114" x2="100" y2="114" stroke="#FDCC6E" strokeWidth="1.2" />
            <rect x="62" y="86" width="10" height="16" rx="2" fill="#FDCC6E" />
          </g>

          {/* Decorative steam static */}
          <g id="decorative-steam-static">
            <path d="M 58 78 Q 62 70 58 64" stroke="#FDCC6E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            <path d="M 76 74 Q 80 66 76 60" stroke="#FDCC6E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </g>

          {/* Condiments static */}
          <g id="condiments-static">
            <rect x="226" y="106" width="24" height="26" rx="4" fill="#2E7D23" stroke="#FDCC6E" strokeWidth="1.5" />
            <rect x="229" y="101" width="18" height="5" rx="1.5" fill="#FDCC6E" />
            <rect x="256" y="110" width="22" height="22" rx="4" fill="#E0A72B" stroke="#FDCC6E" strokeWidth="1.5" />
            <rect x="258" y="105" width="18" height="5" rx="1.5" fill="#FDCC6E" />
          </g>

          {/* Customer (States 2 & 3) */}
          {reducedState > 1 && (
            <g id="customer-character-static" transform="translate(268, 0)">
              <rect x="18" y="128" width="12" height="42" rx="2" fill="#1E3A8A" />
              <rect x="34" y="128" width="12" height="42" rx="2" fill="#1E3A8A" />
              <path d="M 14 82 L 48 82 L 46 130 L 16 130 Z" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1" />
              <rect x="28" y="74" width="6" height="8" rx="1.5" fill="#D99462" />
              <circle cx="31" cy="62" r="12" fill="#D99462" />
              <path d="M 19 62 C 19 50, 43 50, 43 62 C 39 55, 23 55, 19 62 Z" fill="#2A1B0E" />
              <circle cx="26" cy="62" r="1.3" fill="#2A1B0E" />
              <path d="M 24 67 Q 27 70 30 67" stroke="#2A1B0E" strokeWidth="1" strokeLinecap="round" />
              {reducedState === 2 ? (
                <path d="M 18 86 Q 4 102 -6 114" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" />
              ) : (
                <path d="M 18 86 Q 2 100 8 112" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" />
              )}
            </g>
          )}

          {/* The Single Parcel (Explicitly placed based on state) */}
          <g
            id="parcel-static"
            transform={
              reducedState === 1
                ? 'translate(156, 96)'
                : reducedState === 2
                ? 'translate(138, 118)'
                : 'translate(246, 106)'
            }
          >
            <rect x="0" y="0" width="28" height="14" rx="3" fill="#3D2010" stroke="#FDCC6E" strokeWidth="1.5" />
            <rect x="10" y="0" width="7" height="14" fill="#FDCC6E" />
            <line x1="0" y1="7" x2="28" y2="7" stroke="#FDCC6E" strokeWidth="0.8" opacity="0.6" />
          </g>
        </svg>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // LIVE DETERMINISTIC TIMELINE VIEW
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="animation-stage relative w-full h-full flex items-center justify-center select-none overflow-hidden"
      style={{ position: 'relative', overflow: 'hidden' }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 220"
        className="w-full max-w-[420px] h-auto drop-shadow-md overflow-hidden"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Arched Stall Canopy Frame */}
        <path
          d="M 35 180 L 35 70 C 35 30, 275 30, 275 70 L 275 180"
          fill="none"
          stroke="#FDCC6E"
          strokeWidth="2"
          opacity="0.2"
        />

        {/* 1. STAFF CHARACTER (Behind counter at x: 152) */}
        <g id="staff-character">
          <rect x="138" y="128" width="28" height="35" rx="2" fill="#1F2937" />

          <g id="staff-torso" ref={staffTorsoRef}>
            <path
              d="M 132 82 L 172 82 L 169 135 L 135 135 Z"
              fill="#FDCC6E"
              stroke="#E5B252"
              strokeWidth="1"
            />
            {/* Legible RAJU GUPSHUP branding on shirt */}
            <text
              x="152"
              y="102"
              fill="#382414"
              fontSize="5.2"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              textAnchor="middle"
              letterSpacing="0.5"
            >
              RAJU GUPSHUP
            </text>
            <rect x="149" y="74" width="6" height="8" rx="1.5" fill="#DE9E6C" />
            <circle cx="152" cy="62" r="12" fill="#DE9E6C" />
            <path
              d="M 140 62 C 140 50, 164 50, 164 62 C 160 56, 144 56, 140 62 Z"
              fill="#382414"
            />
            <circle cx="155" cy="62" r="1.3" fill="#382414" />
            <circle cx="148" cy="62" r="1.2" fill="#382414" />
            <path
              d="M 152 67 Q 155 70 158 67"
              stroke="#382414"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Resting Left Arm */}
            <path
              d="M 133 84 Q 126 102 132 116"
              stroke="#FDCC6E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="132" cy="116" r="3.2" fill="#DE9E6C" />
          </g>

          {/* Placing Right Arm */}
          <g id="staff-arm" ref={staffArmRef}>
            <path
              d="M 170 84 Q 176 100 172 112"
              stroke="#FDCC6E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="172" cy="112" r="3.2" fill="#DE9E6C" />
          </g>
        </g>

        {/* 2. COUNTER SURFACE & EQUIPMENT */}
        <g id="counter">
          <rect
            x="20"
            y="132"
            width="270"
            height="44"
            rx="4"
            fill="#1C3E18"
            stroke="#FDCC6E"
            strokeWidth="2"
          />
          <line x1="20" y1="134" x2="290" y2="134" stroke="#FDCC6E" strokeWidth="1.5" />
          <rect
            x="36"
            y="102"
            width="64"
            height="30"
            rx="3"
            fill="#3D2010"
            stroke="#FDCC6E"
            strokeWidth="1.8"
          />
          <line x1="36" y1="114" x2="100" y2="114" stroke="#FDCC6E" strokeWidth="1.2" />
          <rect x="62" y="86" width="10" height="16" rx="2" fill="#FDCC6E" />
        </g>

        {/* 3. CONDIMENTS */}
        <g id="condiments">
          <rect
            x="226"
            y="106"
            width="24"
            height="26"
            rx="4"
            fill="#2E7D23"
            stroke="#FDCC6E"
            strokeWidth="1.5"
          />
          <rect x="229" y="101" width="18" height="5" rx="1.5" fill="#FDCC6E" />
          <rect
            x="256"
            y="110"
            width="22"
            height="22"
            rx="4"
            fill="#E0A72B"
            stroke="#FDCC6E"
            strokeWidth="1.5"
          />
          <rect x="258" y="105" width="18" height="5" rx="1.5" fill="#FDCC6E" />
        </g>

        {/* 4. DECORATIVE STEAM */}
        <g id="decorative-steam" ref={decorativeSteamRef}>
          <path
            d="M 58 78 Q 62 70 58 64"
            stroke="#FDCC6E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 76 74 Q 80 66 76 60"
            stroke="#FDCC6E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* 5. CUSTOMER CHARACTER */}
        <g
          id="customer-character"
          ref={customerGroupRef}
          transform="translate(440, 0)"
          style={{ display: 'none' }}
        >
          <g id="customer-bob" ref={customerBobRef}>
            <rect
              id="customer-leg-left"
              ref={customerLegLeftRef}
              x="18"
              y="128"
              width="12"
              height="42"
              rx="2"
              fill="#1E3A8A"
            />
            <rect
              id="customer-leg-right"
              ref={customerLegRightRef}
              x="34"
              y="128"
              width="12"
              height="42"
              rx="2"
              fill="#1E3A8A"
            />
            <path
              d="M 14 82 L 48 82 L 46 130 L 16 130 Z"
              fill="#2563EB"
              stroke="#1D4ED8"
              strokeWidth="1"
            />
            <rect x="28" y="74" width="6" height="8" rx="1.5" fill="#D99462" />
            <circle cx="31" cy="62" r="12" fill="#D99462" />
            <path
              d="M 19 62 C 19 50, 43 50, 43 62 C 39 55, 23 55, 19 62 Z"
              fill="#2A1B0E"
            />
            <circle cx="26" cy="62" r="1.3" fill="#2A1B0E" />
            <path
              d="M 24 67 Q 27 70 30 67"
              stroke="#2A1B0E"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              id="customer-trail-arm"
              ref={customerTrailArmRef}
              d="M 44 86 Q 48 102 44 114"
              stroke="#2563EB"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="44" cy="114" r="3" fill="#D99462" />
            <g id="customer-arm" ref={customerArmRef}>
              <path
                d="M 18 86 Q 4 102 -6 114"
                stroke="#2563EB"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="-6" cy="114" r="3.2" fill="#D99462" />
            </g>
          </g>
        </g>

        {/* 6. THE SINGLE PARCEL (Exactly ONE instance, deterministic anchors) */}
        <g id="parcel" ref={singleParcelRef} transform="translate(156, 96)">
          <rect
            x="0"
            y="0"
            width="28"
            height="14"
            rx="3"
            fill="#3D2010"
            stroke="#FDCC6E"
            strokeWidth="1.5"
          />
          <rect x="10" y="0" width="7" height="14" fill="#FDCC6E" />
          <line
            x1="0"
            y1="7"
            x2="28"
            y2="7"
            stroke="#FDCC6E"
            strokeWidth="0.8"
            opacity="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
