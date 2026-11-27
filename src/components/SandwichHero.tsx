import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SandwichLayers } from './SandwichLayers';
import { FriendA, FriendB } from './IllustratedFriends';
import { ArrowDown, MapPin, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SandwichHeroProps {
  reducedMotion?: boolean;
}

// Exactly two conversation cards shared across all breakpoints
const CONVERSATION_CARDS = [
  {
    speaker: 'left' as const,
    text: '“Bas ek bite.”',
    ariaLabel: 'Friend A says: Bas ek bite.',
  },
  {
    speaker: 'right' as const,
    text: '“Pichhli baar bhi yahi bola tha.”',
    ariaLabel: 'Friend B replies: Pichhli baar bhi yahi bola tha.',
  },
];

export const SandwichHero: React.FC<SandwichHeroProps> = ({ reducedMotion = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  // Character and UI refs (strictly two conversation bubbles)
  const headlineRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const friendAContainerRef = useRef<HTMLDivElement>(null);
  const friendBContainerRef = useRef<HTMLDivElement>(null);
  const bubbleARef = useRef<HTMLDivElement>(null);
  const bubbleBRef = useRef<HTMLDivElement>(null);
  const taglineWordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const validTaglineWords = taglineWordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (prefersReduced) {
      if (validTaglineWords.length > 0) {
        gsap.set(validTaglineWords, { opacity: 1, y: 0 });
      }
    } else if (validTaglineWords.length > 0) {
      // Gentle word-by-word reveal: 18px upward move, fade 0 to 1, 70ms stagger, smooth ease-out
      gsap.set(validTaglineWords, { opacity: 0, y: 18 });
      gsap.to(validTaglineWords, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        delay: 0.2,
        onComplete: () => {
          gsap.set(validTaglineWords, { clearProps: 'transform,opacity' });
        },
      });
    }

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const pinEl = pinRef.current;
      const containerEl = containerRef.current;
      if (!pinEl || !containerEl) return;

      const isMobile = window.innerWidth < 768;

      // Layer Lift Metrics:
      // Controlled, appetizing separation keeping the complete stack visually connected.
      // Shared vertical centerline, gentle proportional spacing.
      const topBreadLift = isMobile ? -58 : -76;
      const topBreadRot = isMobile ? -3 : -3.5;
      const topBreadX = isMobile ? -4 : -6;

      const cheeseLift = isMobile ? -34 : -44;
      const cheeseRot = isMobile ? 1 : 1.5;

      const vegLift = isMobile ? -18 : -24;
      const vegRot = isMobile ? -1 : -1;

      const mainLift = isMobile ? -6 : -8;
      const sauceMove = isMobile ? 2 : 3;
      const lowerMove = isMobile ? 5 : 7;
      const botBreadDrop = isMobile ? 10 : 14;

      // Master Timeline linked to ScrollTrigger scrub
      const masterTL = gsap.timeline({
        scrollTrigger: {
          trigger: containerEl,
          start: 'top top',
          end: isMobile ? '+=170%' : '+=220%',
          pin: pinEl,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // ──────────────────────────────────────────────
      // INITIAL STATES (Exact closed sandwich baseline)
      // ──────────────────────────────────────────────
      gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      gsap.set(promptRef.current, { opacity: 1, y: 0 });

      // Characters are visible in the scene looking at the food
      gsap.set(friendAContainerRef.current, { opacity: 1, x: 0 });
      gsap.set(friendBContainerRef.current, { opacity: 1, x: 0 });
      gsap.set('#friend-a-head', { rotation: 0 });
      gsap.set('#friend-a-arm', { rotation: 0 });
      gsap.set('#friend-b-head', { rotation: 0 });
      gsap.set('#friend-b-arm', { rotation: 0 });

      // Bubbles initially hidden (exactly two conversation cards)
      gsap.set(bubbleARef.current, { opacity: 0, scale: 0.92, y: 10 });
      gsap.set(bubbleBRef.current, { opacity: 0, scale: 0.92, y: 10 });

      // All 8 sandwich layers strictly zeroed (perfect closed state)
      gsap.set(
        [
          '.layer-top-bread',
          '.layer-cheese',
          '.layer-vegetables',
          '.layer-main-filling',
          '.layer-sauce',
          '.layer-lower-filling',
          '.layer-bottom-bread',
        ],
        { x: 0, y: 0, rotation: 0 }
      );
      gsap.set('.layer-shadow', { scale: 1, opacity: 0.85 });

      // ──────────────────────────────────────────────
      // TIMELINE PHASES (0.00 to 1.00)
      // ──────────────────────────────────────────────

      // ----------------------------------------------
      // PHASE 1: 0.00 – 0.15: Closed sandwich, headline & characters visible
      // ----------------------------------------------
      // (Holds closed sandwich baseline)

      // ----------------------------------------------
      // PHASE 2: 0.15 – 0.30: Headline fades, top bread begins lifting, Friend A leans
      // ----------------------------------------------
      masterTL.to(
        headlineRef.current,
        { opacity: 0, y: -24, ease: 'power1.in', duration: 0.10 },
        0.14
      );
      masterTL.to(
        promptRef.current,
        { opacity: 0, y: 12, ease: 'power1.in', duration: 0.08 },
        0.14
      );

      // Top bread lifts smoothly
      masterTL.to(
        '.layer-top-bread',
        {
          y: topBreadLift,
          rotation: topBreadRot,
          x: topBreadX,
          ease: 'power2.out',
          duration: 0.18,
        },
        0.16
      );

      // Friend A tilts head & leans slightly toward the sandwich
      masterTL.to(
        '#friend-a-head',
        { rotation: 3.5, ease: 'power1.out', duration: 0.14 },
        0.18
      );

      // ----------------------------------------------
      // PHASE 3: 0.30 – 0.50: Filling layers separate gently, Friend B turns, Bubble A appears
      // ----------------------------------------------
      masterTL.to(
        '.layer-cheese',
        {
          y: cheeseLift,
          rotation: cheeseRot,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.28
      );

      masterTL.to(
        '.layer-vegetables',
        {
          y: vegLift,
          rotation: vegRot,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.30
      );

      masterTL.to(
        '.layer-main-filling',
        {
          y: mainLift,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.31
      );

      masterTL.to(
        '.layer-sauce',
        {
          y: sauceMove,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.32
      );

      masterTL.to(
        '.layer-lower-filling',
        {
          y: lowerMove,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.32
      );

      masterTL.to(
        '.layer-bottom-bread',
        {
          y: botBreadDrop,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.32
      );

      masterTL.to(
        '.layer-shadow',
        {
          scale: 0.88,
          opacity: 0.55,
          ease: 'power2.out',
          duration: 0.15,
        },
        0.32
      );

      // ----------------------------------------------
      // PHASE 3: 0.20 – 0.45: Card 1 appears beside Friend A, hand gesture, remains readable
      // ----------------------------------------------
      // Friend A performs small hand gesture & lean
      masterTL.to(
        '#friend-a-arm',
        { rotation: 14, ease: 'power2.out', duration: 0.10 },
        0.22
      );

      // Card 1 appears: “Bas ek bite.” (fades in and moves upward 10px)
      masterTL.to(
        bubbleARef.current,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'back.out(1.1)',
          duration: 0.08,
        },
        0.22
      );

      // Card 1 holds until 0.40, then cleanly fades out before Card 2
      masterTL.to(
        bubbleARef.current,
        {
          opacity: 0,
          scale: 0.95,
          y: -8,
          ease: 'power1.in',
          duration: 0.05,
        },
        0.40
      );

      // ----------------------------------------------
      // PHASE 4: 0.45 – 0.70: Card 1 gone, Card 2 appears beside Friend B, reply gesture
      // ----------------------------------------------
      // Friend B turns slightly toward Friend A
      masterTL.to(
        '#friend-b-head',
        { rotation: -5, ease: 'power2.out', duration: 0.08 },
        0.46
      );

      // Friend B performs a small reply gesture
      masterTL.to(
        '#friend-b-arm',
        { rotation: -10, ease: 'power2.out', duration: 0.08 },
        0.47
      );

      // Card 2 appears: “Pichhli baar bhi yahi bola tha.” (fades in and moves upward 10px)
      masterTL.to(
        bubbleBRef.current,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'back.out(1.1)',
          duration: 0.08,
        },
        0.47
      );

      // Card 2 holds until 0.65, then cleanly fades out
      masterTL.to(
        bubbleBRef.current,
        {
          opacity: 0,
          scale: 0.95,
          y: -8,
          ease: 'power1.in',
          duration: 0.05,
        },
        0.65
      );

      // ----------------------------------------------
      // PHASE 5: 0.70 – 1.00: Both return attention to sandwich, reassembles cleanly
      // ----------------------------------------------
      masterTL.to('#friend-a-arm', { rotation: 0, ease: 'power1.inOut', duration: 0.12 }, 0.70);
      masterTL.to('#friend-b-arm', { rotation: 0, ease: 'power1.inOut', duration: 0.12 }, 0.70);
      masterTL.to('#friend-a-head', { rotation: 0, ease: 'power1.inOut', duration: 0.12 }, 0.71);
      masterTL.to('#friend-b-head', { rotation: 0, ease: 'power1.inOut', duration: 0.12 }, 0.71);

      // Progressive sandwich reassembly:
      // Lower layers anchor first, upper layers follow, top bread closes last
      masterTL.to(
        '.layer-bottom-bread',
        { y: 0, ease: 'power2.inOut', duration: 0.14 },
        0.72
      );
      masterTL.to(
        '.layer-lower-filling',
        { y: 0, ease: 'power2.inOut', duration: 0.14 },
        0.73
      );
      masterTL.to(
        '.layer-sauce',
        { y: 0, ease: 'power2.inOut', duration: 0.14 },
        0.74
      );
      masterTL.to(
        '.layer-main-filling',
        { y: 0, ease: 'power2.inOut', duration: 0.14 },
        0.75
      );
      masterTL.to(
        '.layer-vegetables',
        { y: 0, rotation: 0, ease: 'power2.inOut', duration: 0.14 },
        0.76
      );
      masterTL.to(
        '.layer-cheese',
        { y: 0, rotation: 0, ease: 'power2.inOut', duration: 0.14 },
        0.77
      );
      masterTL.to(
        '.layer-shadow',
        { scale: 1, opacity: 0.85, ease: 'power2.inOut', duration: 0.14 },
        0.78
      );

      // Top bread closes last — final closed state matches initial exactly
      masterTL.to(
        '.layer-top-bread',
        {
          y: 0,
          rotation: 0,
          x: 0,
          ease: 'power2.inOut',
          duration: 0.14,
        },
        0.78
      );

      // Characters smoothly slide outward slightly as menu approaches
      masterTL.to(
        friendAContainerRef.current,
        { x: isMobile ? -20 : -40, opacity: 0.3, ease: 'power1.in', duration: 0.10 },
        0.90
      );
      masterTL.to(
        friendBContainerRef.current,
        { x: isMobile ? 20 : 40, opacity: 0.3, ease: 'power1.in', duration: 0.10 },
        0.90
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      id="hero-scene"
      className="relative w-full bg-[#265121] text-[#FDCC6E] overflow-hidden"
    >
      <div
        ref={pinRef}
        className="w-full h-screen min-h-[640px] max-h-[1020px] relative flex flex-col items-center justify-between px-4 sm:px-8 md:px-12 pt-20 pb-6 overflow-hidden"
      >
        {/* Accessible skip link */}
        <a
          href="#menu"
          className="absolute top-24 left-6 z-50 px-4 py-2 bg-[#FDCC6E] text-[#4D3726] font-semibold text-xs rounded-full shadow-lg opacity-0 focus:opacity-100 transition-opacity"
        >
          Skip to Menu ↓
        </a>

        {/* 1. Opening Poster Headline (0 - 15% phase) */}
        <div
          ref={headlineRef}
          className="w-full max-w-4xl text-center z-20 pointer-events-none mt-1 sm:mt-3 px-2"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDCC6E]/10 border border-[#FDCC6E]/20 text-xs md:text-sm font-medium tracking-wide text-[#FDCC6E] mb-2 uppercase">
            <MapPin className="w-3.5 h-3.5" />
            <span>Churchgate, Mumbai</span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-[#FDCC6E] leading-[1.0] drop-shadow-sm text-balance">
            Sandwich ke saath,<br />
            <span className="text-[#FDF9F0]">thodi gupshup.</span>
          </h1>

          {/* Supporting Brand Tagline: "Pet bhare, mann nahi." */}
          <div className="mt-2.5 sm:mt-3 mb-1.5 sm:mb-2">
            <p
              aria-label="Pet bhare, mann nahi."
              className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl text-[#FDCC6E] tracking-tight text-center select-none"
            >
              <span className="sr-only">Pet bhare, mann nahi.</span>
              <span
                aria-hidden="true"
                className="inline-flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-0.5"
              >
                {/* On desktop: single line. On mobile: wraps naturally between two halves */}
                <span className="inline-flex items-center gap-[0.28em] whitespace-nowrap">
                  <span
                    ref={el => { taglineWordRefs.current[0] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    Pet
                  </span>
                  <span
                    ref={el => { taglineWordRefs.current[1] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    bhare,
                  </span>
                </span>
                <span className="inline-flex items-center gap-[0.28em] whitespace-nowrap">
                  <span
                    ref={el => { taglineWordRefs.current[2] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    mann
                  </span>
                  <span
                    ref={el => { taglineWordRefs.current[3] = el; }}
                    className="inline-block will-change-transform will-change-opacity"
                  >
                    nahi.
                  </span>
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* 2. Central Stage: Two Characters + Centre Sandwich + Two Conversation Cards */}
        <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-auto min-h-[320px] sm:min-h-[380px]">
          
          {/* Left Character (Friend A - College Student) */}
          <div
            ref={friendAContainerRef}
            className="absolute left-[1%] sm:left-[4%] md:left-[8%] lg:left-[10%] bottom-4 sm:bottom-6 z-20 pointer-events-none"
          >
            {/* Card 1: “Bas ek bite.” (Positioned beside/above Friend A, strictly outside central sandwich zone) */}
            <div
              ref={bubbleARef}
              className="absolute -top-16 sm:-top-24 left-0 sm:-left-4 md:-left-8 z-30 min-w-[160px] sm:min-w-[200px] pointer-events-none"
            >
              <div
                className="relative bg-[#FDCC6E] text-[#4D3726] font-display font-black text-base sm:text-xl px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl shadow-2xl border border-[#4D3726]/15 text-center"
                aria-label={CONVERSATION_CARDS[0].ariaLabel}
              >
                <span>{CONVERSATION_CARDS[0].text}</span>
                {/* Visible tail pointing to Friend A */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 left-7 w-4 h-4 bg-[#FDCC6E] rotate-45 border-r border-b border-[#4D3726]/15"
                />
              </div>
            </div>

            <div className="scale-90 sm:scale-100 origin-bottom-left">
              <FriendA />
            </div>
          </div>

          {/* Central Layered Panini Sandwich (Completely unobstructed, no cards behind or underneath) */}
          <div className="relative z-20 w-[84%] sm:w-[54%] md:w-[44%] max-w-[460px] mx-auto">
            <SandwichLayers />
          </div>

          {/* Right Character (Friend B - Tote Bag & Smirk) */}
          <div
            ref={friendBContainerRef}
            className="absolute right-[1%] sm:right-[4%] md:right-[8%] lg:right-[10%] bottom-4 sm:bottom-6 z-20 pointer-events-none"
          >
            {/* Card 2: “Pichhli baar bhi yahi bola tha.” (Positioned beside/above Friend B, strictly outside central sandwich zone) */}
            <div
              ref={bubbleBRef}
              className="absolute -top-16 sm:-top-24 right-0 sm:-right-4 md:-right-8 z-30 min-w-[190px] sm:min-w-[250px] pointer-events-none"
            >
              <div
                className="relative bg-[#FDCC6E] text-[#4D3726] font-display font-black text-sm sm:text-lg px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl shadow-2xl border border-[#4D3726]/15 text-center"
                aria-label={CONVERSATION_CARDS[1].ariaLabel}
              >
                <span>{CONVERSATION_CARDS[1].text}</span>
                {/* Visible tail pointing to Friend B */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 right-7 w-4 h-4 bg-[#FDCC6E] rotate-45 border-r border-b border-[#4D3726]/15"
                />
              </div>
            </div>

            <div className="scale-90 sm:scale-100 origin-bottom-right">
              <FriendB />
            </div>
          </div>
        </div>

        {/* 3. Bottom Scroll Prompt (0 - 15% phase) */}
        <div
          ref={promptRef}
          className="w-full max-w-md text-center z-20 pointer-events-none mb-1 sm:mb-2"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FDCC6E] bg-[#FDCC6E]/10 px-4 py-2 rounded-full border border-[#FDCC6E]/20 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-[#FDCC6E] animate-pulse" />
            <span>Scroll karo. Gupshup kholo.</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#FDCC6E]" />
          </div>
        </div>
      </div>

      {/* Reduced Motion Accessible Fallback View (Strictly two conversation cards) */}
      {reducedMotion && (
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <div className="bg-[#FDCC6E]/10 border border-[#FDCC6E]/20 rounded-2xl p-6 text-stone-200 text-sm">
            <p className="font-semibold text-[#FDCC6E] mb-2">Motion Disabled Mode</p>
            <div className="space-y-1 mb-4">
              <p>
                Friend A: <em>{CONVERSATION_CARDS[0].text}</em>
              </p>
              <p>
                Friend B: <em>{CONVERSATION_CARDS[1].text}</em>
              </p>
            </div>
            <a
              href="#menu"
              className="inline-block mt-4 px-5 py-2 bg-[#FDCC6E] text-[#4D3726] font-display font-bold text-xs rounded-full"
            >
              Continue to Menu ↓
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
