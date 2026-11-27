import React, { useState, useEffect, useRef } from 'react';
import { Utensils, RotateCcw } from 'lucide-react';
import { BiteSandwich, BiteStage } from './BiteSandwich';
import { FriendA, FriendB } from './IllustratedFriends';

type InteractionState =
  | 'FULL'
  | 'BITE_1'
  | 'BITE_2'
  | 'BITE_3'
  | 'BITE_4'
  | 'FINISHED'
  | 'READY_TO_ORDER'
  | 'RESETTING';

interface FriendsSharingSectionProps {
  reducedMotion?: boolean;
}

export const FriendsSharingSection: React.FC<FriendsSharingSectionProps> = ({
  reducedMotion = false
}) => {
  // Current bite stage: 0 = Full sandwich, 5 = Finished
  const [biteStage, setBiteStage] = useState<BiteStage>(0);
  const [, setState] = useState<InteractionState>('FULL');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSquashed, setIsSquashed] = useState(false);
  const [isRising, setIsRising] = useState(false);
  const [showPunchline, setShowPunchline] = useState(false);
  const [punchlineFading, setPunchlineFading] = useState(false);

  // Screen reader announcements
  const [srAnnouncement, setSrAnnouncement] = useState(
    "Whole grilled Mumbai panini sandwich placed on the counter between two friends."
  );

  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [reducedMotion]);

  // Character animation states (controlled lean, head dip, arm gesture)
  const [charA, setCharA] = useState({
    bodyShiftX: 0,
    bodyLean: 0,
    headRotation: 0,
    headShiftY: 0,
    armRotation: 0
  });

  const [charB, setCharB] = useState({
    bodyShiftX: 0,
    bodyLean: 0,
    headRotation: 0,
    headShiftY: 0,
    armRotation: 0
  });

  // Track active timeouts to prevent leaks or orphan callbacks
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const addTimer = (cb: () => void, delayMs: number) => {
    const id = setTimeout(cb, delayMs);
    timersRef.current.push(id);
    return id;
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  /**
   * Coordinated Eating Sequence (0–800ms timeline)
   * Left character starts ~40ms earlier than right.
   * Subtle movements: Head 4-8px, body lean 2-3 deg, arm rotation 12-16 deg.
   */
  const handleTakeBite = () => {
    if (isAnimating || biteStage >= 5) return;

    clearAllTimers();
    setIsAnimating(true);

    const nextStage = (biteStage + 1) as BiteStage;

    // Reduced motion support: instant state change
    if (reducedMotion) {
      setBiteStage(nextStage);
      const stateMap: InteractionState[] = [
        'FULL',
        'BITE_1',
        'BITE_2',
        'BITE_3',
        'BITE_4',
        'FINISHED'
      ];
      setState(stateMap[nextStage]);
      setIsAnimating(false);

      if (nextStage === 5) {
        setShowPunchline(true);
        setState('READY_TO_ORDER');
        setSrAnnouncement("Sandwich finished. Pet bhare, mann nahi.");
      } else {
        setSrAnnouncement(`Bite ${nextStage} taken. ${5 - nextStage} bites remaining.`);
      }
      return;
    }

    // 0–100ms: Button disabled, characters focus toward the food
    setCharA(prev => ({ ...prev, headRotation: 2 }));
    setCharB(prev => ({ ...prev, headRotation: -2 }));

    // 100–300ms: Character A begins lean (~100ms), Character B follows ~40ms later (~140ms)
    addTimer(() => {
      // Character A lean & arm gesture
      setCharA({
        bodyShiftX: 6,
        bodyLean: 2.5,
        headRotation: 4,
        headShiftY: 3,
        armRotation: 14
      });
    }, 100);

    addTimer(() => {
      // Character B follows (~40ms after A)
      setCharB({
        bodyShiftX: -6,
        bodyLean: -2.5,
        headRotation: -4,
        headShiftY: 3,
        armRotation: -14
      });
      // Gentle squash press on the sandwich as hands reach it
      setIsSquashed(true);
    }, 140);

    // 300–420ms: Both characters perform bite gesture (subtle head tilt & dip, 4-6px)
    addTimer(() => {
      setCharA(prev => ({
        ...prev,
        headShiftY: 6,
        headRotation: 5
      }));
      setCharB(prev => ({
        ...prev,
        headShiftY: 6,
        headRotation: -5
      }));
    }, 310);

    // 450–620ms: Remove bite from both sides, sandwich settles, characters return to seated posture
    addTimer(() => {
      setIsSquashed(false);
      setBiteStage(nextStage);

      const stateMap: InteractionState[] = [
        'FULL',
        'BITE_1',
        'BITE_2',
        'BITE_3',
        'BITE_4',
        'FINISHED'
      ];
      setState(stateMap[nextStage]);

      // Return both figures smoothly to upright seated position
      setCharA({
        bodyShiftX: 0,
        bodyLean: 0,
        headRotation: 0,
        headShiftY: 0,
        armRotation: 0
      });
      setCharB({
        bodyShiftX: 0,
        bodyLean: 0,
        headRotation: 0,
        headShiftY: 0,
        armRotation: 0
      });

      if (nextStage < 5) {
        setSrAnnouncement(`Bite ${nextStage} taken from both sides. ${5 - nextStage} bites remaining.`);
      }
    }, 460);

    // 650–800ms: Complete cycle, re-enable button or trigger punchline
    addTimer(() => {
      if (nextStage < 5) {
        setIsAnimating(false);
      } else {
        // Final bite finished!
        setSrAnnouncement("Sandwich is completely finished. Pet bhare, mann nahi.");
        // Wait 350ms after vanishing before displaying tagline & switching button
        addTimer(() => {
          setShowPunchline(true);
          setState('READY_TO_ORDER');
          setIsAnimating(false);
        }, 360);
      }
    }, 720);
  };

  /**
   * Reset Sequence for "Order one more"
   */
  const handleOrderOneMore = () => {
    if (isAnimating) return;

    clearAllTimers();
    setIsAnimating(true);
    setState('RESETTING');

    if (reducedMotion) {
      setShowPunchline(false);
      setPunchlineFading(false);
      setBiteStage(0);
      setState('FULL');
      setIsAnimating(false);
      setSrAnnouncement("New whole sandwich placed on the counter.");
      return;
    }

    // 0–200ms: Punchline message begins fading
    setPunchlineFading(true);

    // 200–500ms: New complete sandwich rises into position; characters look toward it
    addTimer(() => {
      setShowPunchline(false);
      setPunchlineFading(false);
      setBiteStage(0);
      setIsRising(true);

      setCharA({
        bodyShiftX: 2,
        bodyLean: 1,
        headRotation: 2,
        headShiftY: 0,
        armRotation: 4
      });
      setCharB({
        bodyShiftX: -2,
        bodyLean: -1,
        headRotation: -2,
        headShiftY: 0,
        armRotation: -4
      });
    }, 220);

    // 500–700ms: Sandwich settles; button switches back to "Ek aur bite"
    addTimer(() => {
      setIsRising(false);
      setCharA({
        bodyShiftX: 0,
        bodyLean: 0,
        headRotation: 0,
        headShiftY: 0,
        armRotation: 0
      });
      setCharB({
        bodyShiftX: 0,
        bodyLean: 0,
        headRotation: 0,
        headShiftY: 0,
        armRotation: 0
      });
      setState('FULL');
      setIsAnimating(false);
      setSrAnnouncement("Fresh new whole sandwich placed on the counter. Ready to take bites.");
    }, 550);
  };

  const isFinished = biteStage === 5;

  return (
    <section
      ref={sectionRef}
      id="sharing-scene"
      className="relative w-full bg-[#265121] py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-10 overflow-hidden text-[#FDF9F0]"
      aria-labelledby="sharing-headline"
    >
      {/* Subtle ambient warm lighting glow behind the counter */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-[#FDCC6E]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Screen reader live region */}
      <div className="sr-only" aria-live="polite" role="status">
        {srAnnouncement}
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* 1. Sandwich Headline (Main Visual Focus) */}
        <div className="text-center max-w-3xl mb-6 sm:mb-10 md:mb-12 px-4">
          <h2
            id="sharing-headline"
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-[#FDCC6E] leading-[1.18] sm:leading-[1.15] tracking-tight"
          >
            {/* Line 1: Upward reveal with soft fade (450-600ms ease-out) */}
            <span
              className={`block transition-all duration-500 ease-out ${
                hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              Sandwich itna delicious,
            </span>
            {/* Line 2: Staggered by 100ms, then stable */}
            <span
              className={`block transition-all duration-500 ease-out delay-100 ${
                hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              ek bite pe kaise rukoge?
            </span>
          </h2>
        </div>

        {/* 3. Central Counter & Friends Stage */}
        {/* Three-column layout: [Left Character (Friend A)] | [Sandwich Zone] | [Right Character (Friend B)] */}
        <div className="relative w-full max-w-5xl flex flex-col items-center justify-end px-2 sm:px-4">
          
          {/* Character & Sandwich Stage Row */}
          <div className="relative w-full grid grid-cols-12 items-end z-20">
            
            {/* Left Column: Friend A (Left third: cols 1-3, occupying ~18-23% center on desktop) */}
            <div
              className={`col-span-3 sm:col-span-3 md:col-span-3 flex justify-start sm:justify-center md:justify-start items-end z-20 pointer-events-none pl-1 sm:pl-3 md:pl-6 transition-all duration-500 ease-out delay-300 ${
                hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <FriendA
                headRotation={charA.headRotation}
                headShiftY={charA.headShiftY}
                armRotation={charA.armRotation}
                bodyShiftX={charA.bodyShiftX}
                bodyLean={charA.bodyLean}
                className="w-32 sm:w-44 md:w-52 lg:w-56 -mb-6 sm:-mb-8"
              />
            </div>

            {/* Center Column: Sandwich interaction zone (Cols 4-9, exactly 50% center) */}
            <div
              className={`col-span-6 sm:col-span-6 md:col-span-6 flex flex-col items-center justify-end z-30 px-1 sm:px-4 transition-all duration-500 ease-out delay-[420ms] ${
                hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div
                className={`relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] mb-1 sm:mb-2 transition-all duration-300 ${
                  isRising ? 'translate-y-4 opacity-50' : 'translate-y-0 opacity-100'
                }`}
              >
                <BiteSandwich
                  stage={biteStage}
                  isSquashed={isSquashed}
                />
              </div>
            </div>

            {/* Right Column: Friend B (Right third: cols 10-12, occupying ~77-82% center on desktop) */}
            <div
              className={`col-span-3 sm:col-span-3 md:col-span-3 flex justify-end sm:justify-center md:justify-end items-end z-20 pointer-events-none pr-1 sm:pr-3 md:pr-6 transition-all duration-500 ease-out delay-300 ${
                hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <FriendB
                headRotation={charB.headRotation}
                headShiftY={charB.headShiftY}
                armRotation={charB.armRotation}
                bodyShiftX={charB.bodyShiftX}
                bodyLean={charB.bodyLean}
                className="w-32 sm:w-44 md:w-52 lg:w-56 -mb-6 sm:-mb-8"
              />
            </div>
          </div>

          {/* Wooden Counter Surface (Polished warm wood + brass trim) */}
          {/* Positioned cleanly at the baseline, overlapping the lower ~30px of both figures equally */}
          <div className="relative w-full h-16 sm:h-20 bg-gradient-to-b from-[#3D2514] to-[#25150A] rounded-t-2xl shadow-2xl border-t-2 border-[#FDCC6E]/40 z-35 -mt-6 sm:-mt-8">
            {/* Top counter brass bevel rail */}
            <div className="w-full h-1.5 bg-gradient-to-r from-[#FDCC6E]/20 via-[#FDCC6E]/45 to-[#FDCC6E]/20" />
            
            {/* Subtle Raju Gupshup brass badge on left only - NO right-side location text */}
            <div className="px-6 py-2.5 flex items-center justify-start text-[11px] sm:text-xs font-mono tracking-wider text-[#FDCC6E]/60 uppercase">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FDCC6E]/60" />
                <span className="font-semibold tracking-widest text-[#FDCC6E]/70">Raju Gupshup</span>
              </span>
            </div>
          </div>
        </div>

        {/* 4. Action Button: Centered below counter with generous spacing */}
        <div
          className={`mt-6 sm:mt-8 z-30 flex flex-col items-center transition-all duration-500 ease-out delay-500 ${
            hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {/* Completion Tagline: Revealed after final bite */}
          {isFinished && showPunchline && (
            <div
              className={`mb-3 sm:mb-4 transition-all duration-700 ease-out ${
                punchlineFading ? 'opacity-0 -translate-y-1' : 'opacity-100 translate-y-0'
              }`}
              role="status"
              aria-live="polite"
            >
              <p className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FDCC6E] text-center tracking-tight drop-shadow-sm select-none">
                “Pet bhare, mann nahi.”
              </p>
            </div>
          )}

          <button
            onClick={isFinished ? handleOrderOneMore : handleTakeBite}
            disabled={isAnimating}
            className={`min-h-[48px] min-w-[200px] sm:min-w-[220px] px-8 py-3 rounded-full font-display font-bold text-sm sm:text-base shadow-xl flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDCC6E]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#265121] ${
              isFinished
                ? 'bg-[#FDF9F0] text-[#265121] hover:bg-[#FDCC6E] hover:text-[#4D3726] active:scale-95'
                : 'bg-[#FDCC6E] text-[#4D3726] hover:bg-[#FCE29A] hover:shadow-2xl hover:scale-[1.02] active:scale-95'
            } ${isAnimating ? 'opacity-70 cursor-not-allowed' : 'opacity-100'}`}
            aria-label={
              isFinished
                ? "Order one more sandwich"
                : `Take a bite from the sandwich. Current bites: ${biteStage} of 5.`
            }
          >
            {isFinished ? (
              <>
                <RotateCcw className={`w-4 h-4 transition-transform duration-300 ${isAnimating ? 'animate-spin' : ''}`} />
                <span>Order one more</span>
              </>
            ) : (
              <>
                <Utensils className="w-4 h-4 text-[#4D3726]" />
                <span>Ek aur bite</span>
              </>
            )}
          </button>

          {/* Visual bite progress indicator dots */}
          <div
            className="flex items-center gap-2 mt-4 text-[#FDCC6E]/40"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4].map(idx => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  biteStage > idx
                    ? 'bg-[#FDCC6E] scale-110 shadow-sm'
                    : 'bg-[#FDCC6E]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
