import React from 'react';

export interface CharacterProps {
  headRotation?: number; // degrees
  headShiftY?: number; // px vertical movement
  armRotation?: number; // degrees
  bodyShiftX?: number; // px
  bodyLean?: number; // degrees tilt towards center
  isSpeaking?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Friend A: College student with wavy hair, stylish round spectacles,
 * casual forest-green hoodie with drawstrings, and an eager, expressive gaze.
 * Completely drawn with both shoulders, connected arms, natural hands, and clean vector shapes.
 */
export const FriendA: React.FC<CharacterProps> = ({
  headRotation = 0,
  headShiftY = 0,
  armRotation = 0,
  bodyShiftX = 0,
  bodyLean = 0,
  className = "",
  style = {}
}) => {
  return (
    <div
      className={`relative w-40 sm:w-52 md:w-60 select-none ${className}`}
      style={{
        transform: `translateX(${bodyShiftX}px) rotate(${bodyLean}deg)`,
        transformOrigin: 'bottom center',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        ...style
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 320"
        className="w-full h-auto drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Backpack strap behind far left shoulder */}
        <path
          d="M 62 145 C 50 175, 45 230, 52 310"
          stroke="#4D3726"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 62 145 C 50 175, 45 230, 52 310"
          stroke="#FDCC6E"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Far Left Arm & Shoulder (Rests comfortably along body) */}
        <g id="friend-a-left-arm-far">
          {/* Shoulder curve to upper arm */}
          <path
            d="M 80 160 C 65 170, 52 195, 48 230 C 44 260, 48 290, 54 315 L 75 315 C 70 290, 68 260, 72 235 C 75 210, 84 185, 94 170 Z"
            fill="#1E431A"
          />
          {/* Forearm & rested hand near hip/counter */}
          <path
            d="M 52 290 C 50 300, 52 312, 56 318 L 72 318 C 70 310, 68 300, 68 290 Z"
            fill="#DE9E6C"
          />
        </g>

        {/* Torso / Casual Hoodie Body */}
        <g id="friend-a-torso">
          {/* Main hoodie body */}
          <path
            d="M 84 158 
               C 70 175, 62 230, 58 318 
               L 202 318 
               C 198 230, 190 175, 176 158 
               Z"
            fill="#265121"
          />
          {/* Kangaroo front pocket */}
          <path
            d="M 82 255 C 104 240, 156 240, 178 255 L 174 318 L 86 318 Z"
            fill="#1B3D17"
          />
          {/* Kangaroo pocket stitch highlight */}
          <path
            d="M 86 260 C 106 246, 154 246, 174 260"
            stroke="#265121"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="none"
          />
          {/* Hoodie drawstrings */}
          <path d="M 115 168 L 112 222" stroke="#FDCC6E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 145 168 L 148 218" stroke="#FDCC6E" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="112" cy="222" r="2.5" fill="#C47E38" />
          <circle cx="148" cy="218" r="2.5" fill="#C47E38" />
          
          {/* Collar / V-neck inner */}
          <path d="M 104 152 Q 130 172 156 152" fill="#4D3726" />
        </g>

        {/* Head & Neck (Pivots from base of neck: 130, 150) */}
        <g
          id="friend-a-head"
          style={{
            transform: `rotate(${headRotation}deg) translateY(${headShiftY}px)`,
            transformOrigin: '130px 150px',
            transition: 'transform 0.35s ease-out'
          }}
        >
          {/* Neck */}
          <rect x="118" y="126" width="24" height="30" rx="5" fill="#D2905E" />
          <path d="M 118 142 Q 130 148 142 142 L 142 154 L 118 154 Z" fill="#B87645" opacity="0.4" />

          {/* Head Shape */}
          <ellipse cx="130" cy="95" rx="36" ry="42" fill="#DE9E6C" />
          
          {/* Left Ear */}
          <ellipse cx="94" cy="98" rx="6.5" ry="10" fill="#DE9E6C" />
          <ellipse cx="94" cy="98" rx="4" ry="6" fill="#C48050" />

          {/* College Student Haircut (Wavy dark hair) */}
          <path
            d="M 94 85 
               C 88 54, 114 38, 140 38 
               C 166 38, 178 58, 175 85 
               C 166 74, 154 72, 142 78 
               C 128 73, 108 72, 94 85 Z"
            fill="#382414"
          />
          <path
            d="M 96 85 C 94 64, 115 48, 136 46 C 160 44, 174 62, 172 82 C 160 74, 149 76, 137 72 C 120 75, 107 78, 96 85 Z"
            fill="#4D3726"
          />

          {/* Eyebrows */}
          <path d="M 114 78 Q 124 75 132 78" stroke="#382414" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 144 78 Q 154 75 162 78" stroke="#382414" strokeWidth="2.5" strokeLinecap="round" />

          {/* Stylish Round Spectacles */}
          <g stroke="#FDCC6E" strokeWidth="2.5" fill="none">
            <circle cx="124" cy="92" r="13" />
            <circle cx="154" cy="92" r="13" />
            <line x1="137" y1="92" x2="141" y2="92" strokeWidth="3" />
            <line x1="111" y1="90" x2="98" y2="93" />
          </g>

          {/* Friendly Eyes looking right toward sandwich */}
          <ellipse cx="128" cy="92" rx="3.5" ry="4" fill="#382414" />
          <circle cx="129" cy="90" r="1.3" fill="#FFFFFF" />
          <ellipse cx="158" cy="92" rx="3.5" ry="4" fill="#382414" />
          <circle cx="159" cy="90" r="1.3" fill="#FFFFFF" />

          {/* Nose */}
          <path d="M 142 92 L 146 102 L 140 105" stroke="#B87645" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Expressive Warm Smile */}
          <path
            d="M 128 116 Q 142 128 158 117"
            stroke="#663311"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Near Right Arm (Connected from shoulder, reaching toward sandwich) */}
        <g
          id="friend-a-arm"
          style={{
            transform: `rotate(${armRotation}deg)`,
            transformOrigin: '172px 172px', // Shoulder socket pivot
            transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* Upper Arm Sleeve */}
          <path
            d="M 166 166 C 182 174, 205 198, 208 214 L 186 226 C 180 212, 160 190, 148 180 Z"
            fill="#265121"
          />
          {/* Elbow crease fold */}
          <path d="M 188 210 Q 196 218 190 224" stroke="#1B3D17" strokeWidth="2" fill="none" />

          {/* Forearm & Hoodie Cuff */}
          <path
            d="M 202 216 L 228 228 L 222 242 L 194 228 Z"
            fill="#1B3D17"
          />
          <path
            d="M 224 230 L 244 238 L 238 248 L 218 240 Z"
            fill="#DE9E6C"
          />

          {/* Hand pointing eagerly toward sandwich */}
          <g transform="translate(236, 234) rotate(-5)">
            <ellipse cx="10" cy="10" rx="9" ry="6" fill="#DE9E6C" />
            {/* Extended index finger pointing toward food */}
            <path d="M 14 8 Q 28 6 32 10 Q 28 14 18 13" fill="#DE9E6C" />
            <path d="M 8 4 Q 13 -2 17 2 Q 15 8 8 8" fill="#DE9E6C" />
            <path d="M 12 12 Q 22 14 24 18 Q 18 20 10 16" fill="#DE9E6C" />
            {/* Knuckle definition */}
            <line x1="12" y1="7" x2="16" y2="7" stroke="#C48050" strokeWidth="1" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
};

/**
 * Friend B: Casual friend with stylish side-part hair, ochre/mustard shirt,
 * sling bag, and a knowing smirk: "Pichhli baar bhi yahi bola tha."
 * Completely drawn with both shoulders, connected arms, natural hands, and clean vector shapes.
 */
export const FriendB: React.FC<CharacterProps> = ({
  headRotation = 0,
  headShiftY = 0,
  armRotation = 0,
  bodyShiftX = 0,
  bodyLean = 0,
  className = "",
  style = {}
}) => {
  return (
    <div
      className={`relative w-40 sm:w-52 md:w-60 select-none ${className}`}
      style={{
        transform: `translateX(${bodyShiftX}px) rotate(${bodyLean}deg)`,
        transformOrigin: 'bottom center',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        ...style
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 320"
        className="w-full h-auto drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Far Right Arm & Shoulder (Rests comfortably along body) */}
        <g id="friend-b-right-arm-far">
          {/* Shoulder curve to upper arm */}
          <path
            d="M 180 160 C 195 170, 208 195, 212 230 C 216 260, 212 290, 206 315 L 185 315 C 190 290, 192 260, 188 235 C 185 210, 176 185, 166 170 Z"
            fill="#D49E3A"
          />
          {/* Forearm & rested hand near hip */}
          <path
            d="M 208 290 C 210 300, 208 312, 204 318 L 188 318 C 190 310, 192 300, 192 290 Z"
            fill="#D99462"
          />
        </g>

        {/* Sling Bag Strap across chest */}
        <path
          d="M 72 165 L 202 318"
          stroke="#4D3726"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 72 165 L 202 318"
          stroke="#FDCC6E"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Torso / Casual Shirt & Layered Jacket */}
        <g id="friend-b-torso">
          {/* Shirt body */}
          <path
            d="M 176 158 
               C 190 175, 198 230, 202 318 
               L 58 318 
               C 62 230, 70 175, 84 158 
               Z"
            fill="#FDCC6E"
          />
          {/* Dark Brown collar & buttons */}
          <path d="M 114 152 L 130 174 L 146 152 Z" fill="#4D3726" />
          <circle cx="130" cy="198" r="2.5" fill="#4D3726" />
          <circle cx="130" cy="228" r="2.5" fill="#4D3726" />
          <circle cx="130" cy="258" r="2.5" fill="#4D3726" />

          {/* Canvas Tote bag pocket on side */}
          <path
            d="M 165 250 L 214 260 L 210 318 L 160 318 Z"
            fill="#E5B252"
          />
        </g>

        {/* Head & Neck (Pivots from base of neck: 130, 150) */}
        <g
          id="friend-b-head"
          style={{
            transform: `rotate(${headRotation}deg) translateY(${headShiftY}px)`,
            transformOrigin: '130px 150px',
            transition: 'transform 0.35s ease-out'
          }}
        >
          {/* Neck */}
          <rect x="118" y="126" width="24" height="30" rx="5" fill="#C88350" />
          <path d="M 118 142 Q 130 148 142 142 L 142 154 L 118 154 Z" fill="#B06D3E" opacity="0.4" />

          {/* Head Shape */}
          <ellipse cx="130" cy="95" rx="35" ry="42" fill="#D99462" />

          {/* Right Ear */}
          <ellipse cx="166" cy="98" rx="6.5" ry="10" fill="#D99462" />
          <ellipse cx="166" cy="98" rx="4" ry="6" fill="#B06D3E" />

          {/* Side-Part Hair */}
          <path
            d="M 166 85 
               C 170 54, 146 38, 122 38 
               C 96 38, 84 58, 88 85 
               C 98 74, 114 72, 126 76 
               C 140 72, 154 74, 166 85 Z"
            fill="#2A1B0E"
          />
          <path
            d="M 90 82 C 96 68, 116 52, 140 50 C 160 52, 168 68, 164 82 C 150 74, 138 76, 124 70 C 108 74, 96 76, 90 82 Z"
            fill="#3B2614"
          />

          {/* Eyebrows */}
          <path d="M 98 78 Q 106 74 116 77" stroke="#2A1B0E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 128 77 Q 138 74 146 78" stroke="#2A1B0E" strokeWidth="2.5" strokeLinecap="round" />

          {/* Expressive Witty Eyes looking left toward Friend A & Sandwich */}
          <ellipse cx="104" cy="92" rx="3.5" ry="4" fill="#2A1B0E" />
          <circle cx="103" cy="90" r="1.3" fill="#FFFFFF" />
          <ellipse cx="134" cy="92" rx="3.5" ry="4" fill="#2A1B0E" />
          <circle cx="133" cy="90" r="1.3" fill="#FFFFFF" />

          {/* Nose */}
          <path d="M 118 92 L 114 102 L 120 105" stroke="#B06D3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Knowing Smirk / Witty Smile ("Pichhli baar bhi yahi bola tha") */}
          <path
            d="M 104 118 Q 118 126 134 114"
            stroke="#592A0E"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Smirk dimple */}
          <path d="M 135 112 Q 138 115 136 118" stroke="#592A0E" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>

        {/* Near Left Arm (Connected from shoulder, gesturing toward sandwich) */}
        <g
          id="friend-b-arm"
          style={{
            transform: `rotate(${armRotation}deg)`,
            transformOrigin: '88px 172px', // Shoulder socket pivot
            transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* Upper Arm Sleeve */}
          <path
            d="M 94 166 C 78 174, 55 198, 52 214 L 74 226 C 80 212, 100 190, 112 180 Z"
            fill="#FDCC6E"
          />
          {/* Forearm with rolled sleeve cuff */}
          <path
            d="M 58 216 L 32 228 L 38 242 L 66 228 Z"
            fill="#E5B252"
          />
          <path
            d="M 36 230 L 16 238 L 22 248 L 42 240 Z"
            fill="#D99462"
          />

          {/* Hand gesturing playfully toward sandwich */}
          <g transform="translate(18, 234) rotate(10)">
            <ellipse cx="10" cy="10" rx="9" ry="6" fill="#D99462" />
            <path d="M 6 8 Q -6 6 -10 10 Q -6 14 4 13" fill="#D99462" />
            <path d="M 12 4 Q 7 -2 3 2 Q 5 8 12 8" fill="#D99462" />
            <path d="M 8 12 Q -2 14 -4 18 Q 2 20 10 16" fill="#D99462" />
          </g>
        </g>
      </svg>
    </div>
  );
};

interface SpeechBubbleProps {
  text: string;
  speaker: 'left' | 'right';
  visible: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  speaker,
  visible,
  className = "",
  style = {}
}) => {
  return (
    <div
      className={`transition-all duration-300 pointer-events-none select-none z-50 ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95'
      } ${className}`}
      style={style}
      role="status"
      aria-live="polite"
    >
      <div className="relative bg-[#FDCC6E] text-[#4D3726] font-display font-extrabold text-base sm:text-xl px-5 py-3 rounded-2xl shadow-xl border border-[#4D3726]/10 max-w-[280px] sm:max-w-[320px] text-center leading-snug">
        <span>{text}</span>
        {/* Tail pointing toward the speaker */}
        {speaker === 'left' ? (
          <div className="absolute -bottom-2.5 left-7 w-4 h-4 bg-[#FDCC6E] rotate-45 border-r border-b border-[#4D3726]/10" />
        ) : (
          <div className="absolute -bottom-2.5 right-7 w-4 h-4 bg-[#FDCC6E] rotate-45 border-r border-b border-[#4D3726]/10" />
        )}
      </div>
    </div>
  );
};
