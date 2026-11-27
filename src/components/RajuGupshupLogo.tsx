import React from 'react';

interface RajuGupshupLogoProps {
  className?: string;
  variant?: 'badge' | 'transparent';
  crop?: 'tight' | 'square';
  color?: string; // Text/graphic fill color (default: authentic crimson red #C81D25)
  bgColor?: string; // Background color for 'badge' variant (default: authentic marigold yellow #F5BF46)
}

export const RajuGupshupLogo: React.FC<RajuGupshupLogoProps> = ({
  className = 'h-11 w-auto',
  variant = 'badge',
  crop = 'tight',
  color = '#C81D25',
  bgColor = '#F5BF46'
}) => {
  const isBadge = variant === 'badge';
  const fillColor = color;
  const cutColor = isBadge ? bgColor : '#265121'; // matching background for negative space cutouts

  // Beautifully cropped coordinate systems:
  // 'tight': tightly cropped around the artwork (1.45:1 aspect ratio), no wasted margins, maximum legibility
  // 'square': 1:1 balanced square crop with artwork filling >90% of width
  const viewBox = crop === 'tight' ? '27 97 446 307' : '25 25 450 450';
  const rectX = crop === 'tight' ? 27 : 25;
  const rectY = crop === 'tight' ? 97 : 25;
  const rectW = crop === 'tight' ? 446 : 450;
  const rectH = crop === 'tight' ? 307 : 450;
  const rectRx = crop === 'tight' ? 38 : 52;

  return (
    <svg
      viewBox={viewBox}
      className={`${className} select-none transition-transform duration-200`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Raju Gupshup Logo"
    >
      {/* Badge Background */}
      {isBadge && (
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          rx={rectRx}
          fill={bgColor}
        />
      )}

      {/* Main Logo Graphic: Centered RAJU GUPSHUP */}
      <g id="raju-gupshup-artwork" transform="translate(-55, 0)" fill={fillColor}>
        
        {/* =====================================================
            LETTER R: Young man in profile facing RIGHT
            Hair tufts on top-left, face in upper-right bowl
           ===================================================== */}
        <path
          d="
            M 116,305
            L 116,192
            C 116,184 112,180 105,173
            C 98,166 96,156 102,147
            C 108,136 122,132 136,126
            C 150,120 168,122 181,129
            C 192,135 200,145 203,158
            C 204,165 202,170 198,175
            L 201,177
            C 208,180 214,187 214,192
            C 214,196 209,199 203,202
            L 205,207
            C 212,213 213,220 206,224
            C 199,228 190,228 187,236
            L 202,305
            L 168,305
            L 156,242
            C 153,224 144,220 135,220
            L 135,305
            Z
          "
        />

        {/* Inner face cutouts of the boy (eye, brow, mouth opening) */}
        <circle cx="183" cy="164" r="4.2" fill={cutColor} />
        
        <path
          d="M 176,155 C 182,151 189,152 194,156"
          stroke={cutColor}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        
        <path
          d="
            M 180,197
            C 186,193 193,194 199,199
            C 193,208 184,208 178,202
            Z
          "
          fill={cutColor}
        />

        <path
          d="M 134,136 C 142,148 147,158 150,172"
          stroke={cutColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* =====================================================
            LETTER A: Chunky triangular block with rounded top
           ===================================================== */}
        <path
          d="
            M 200,305
            L 229,162
            C 232,147 245,140 256,140
            C 267,140 280,147 283,162
            L 312,305
            L 278,305
            L 269,260
            L 243,260
            L 234,305
            Z
            M 251,178
            C 248,178 243,183 241,192
            L 236,236
            L 276,236
            L 271,192
            C 269,183 264,178 261,178
            Z
          "
          fillRule="evenodd"
        />

        {/* =====================================================
            LETTER J: Bold vertical bar hooking to the left
           ===================================================== */}
        <path
          d="
            M 319,144
            L 353,144
            L 353,254
            C 353,290 331,306 301,306
            C 286,306 272,299 265,290
            L 284,270
            C 289,275 296,280 305,280
            C 319,280 328,270 328,252
            L 328,144
            Z
          "
        />

        {/* =====================================================
            LETTER U: Vendor / Friend wearing a Topi facing LEFT
           ===================================================== */}
        <path
          d="
            M 360,172
            L 387,172
            L 387,252
            C 387,270 397,281 412,281
            C 427,281 437,270 437,252
            L 437,198
            C 432,193 425,192 418,188
            C 412,184 411,176 418,171
            L 421,166
            C 416,161 414,155 416,148
            C 418,135 427,127 439,121
            C 453,115 472,117 485,124
            C 497,131 505,141 507,154
            L 507,305
            L 473,305
            L 473,220
            C 465,220 457,225 454,243
            L 454,305
            L 360,305
            Z
          "
        />

        <path
          d="M 441,142 C 454,148 471,152 489,154"
          stroke={cutColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        <circle cx="442" cy="162" r="4.2" fill={cutColor} />

        <path
          d="M 436,153 C 441,149 448,150 454,154"
          stroke={cutColor}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="
            M 425,182
            C 432,177 440,178 447,184
            C 440,193 431,193 424,187
            Z
          "
          fill={cutColor}
        />

        {/* =====================================================
            WORD "GUPSHUP"
            Ultra-bold rounded geometric sans-serif lettering
           ===================================================== */}
        <g id="word-gupshup" transform="translate(116, 336)">
          <path d="M 24,0 C 10,0 0,11 0,25 C 0,39 10,50 24,50 C 37,50 46,42 49,30 L 32,30 C 30,34 27,37 23,37 C 16,37 11,32 11,25 C 11,18 16,13 23,13 C 27,13 30,16 32,19 L 49,19 C 45,8 36,0 24,0 Z M 38,24 L 49,24 L 49,36 L 38,36 Z" />
          <path d="M 58,2 L 69,2 L 69,31 C 69,36 72,39 77,39 C 81,39 84,36 84,31 L 84,2 L 95,2 L 95,31 C 95,42 87,50 77,50 C 66,50 58,42 58,31 Z" />
          <path d="M 104,2 L 123,2 C 132,2 139,9 139,18 C 139,27 132,34 123,34 L 115,34 L 115,49 L 104,49 Z M 115,13 L 115,23 L 123,23 C 126,23 128,21 128,18 C 128,15 126,13 123,13 Z" />
          <path d="M 166,12 C 162,5 155,1 148,1 C 139,1 134,6 134,13 C 134,19 139,22 148,25 C 158,28 167,31 167,38 C 167,45 160,50 150,50 C 139,50 131,45 128,37 L 138,33 C 140,38 144,40 149,40 C 154,40 157,37 157,34 C 157,28 152,26 143,23 C 133,20 125,17 125,10 C 125,3 132,0 142,0 C 151,0 157,4 161,10 Z" />
          <path d="M 175,2 L 186,2 L 186,20 L 202,20 L 202,2 L 213,2 L 213,49 L 202,49 L 202,31 L 186,31 L 186,49 L 175,49 Z" />
          <path d="M 222,2 L 233,2 L 233,31 C 233,36 236,39 241,39 C 245,39 248,36 248,31 L 248,2 L 259,2 L 259,31 C 259,42 251,50 241,50 C 230,50 222,42 222,31 Z" />
          <path d="M 268,2 L 287,2 C 296,2 303,9 303,18 C 303,27 296,34 287,34 L 279,34 L 279,49 L 268,49 Z M 279,13 L 279,23 L 287,23 C 290,23 292,21 292,18 C 292,15 290,13 287,13 Z" />
        </g>
      </g>
    </svg>
  );
};
