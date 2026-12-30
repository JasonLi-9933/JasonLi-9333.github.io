/**
 * Avatar — flat "Plastic Love" style portrait badge:
 * Jason (round glasses, black tee) with his black cat Momo
 * peeking over his shoulder, clipped inside the sunset sun.
 */
export default function Avatar({ size = 260 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 320 320"
      role="img"
      aria-label="Flat cartoon portrait of Jason Li wearing round glasses, with his black cat Momo peeking over his shoulder, inside a sunset sun"
    >
      <defs>
        <linearGradient id="avatarSun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC59E" />
          <stop offset="100%" stopColor="#FF7E6B" />
        </linearGradient>
        <clipPath id="avatarClip">
          <circle cx="160" cy="160" r="130" />
        </clipPath>
      </defs>

      {/* sun */}
      <circle cx="160" cy="160" r="130" fill="url(#avatarSun)" />

      <g clipPath="url(#avatarClip)">
        {/* black tee */}
        <path
          d="M70 320 Q70 252 112 240 Q160 224 208 240 Q250 252 250 320 Z"
          fill="#2B2B33"
        />
        {/* crew-neck hint */}
        <path
          d="M138 236 Q160 250 182 236 L182 245 Q160 259 138 245 Z"
          fill="#45454F"
        />

        {/* neck */}
        <rect x="142" y="184" width="36" height="54" rx="15" fill="#F0C49C" />
        <path
          d="M142 196 Q160 210 178 196 L178 184 L142 184 Z"
          fill="#E3B288"
        />

        {/* ears */}
        <circle cx="102" cy="148" r="9" fill="#F0C49C" />
        <circle cx="218" cy="148" r="9" fill="#F0C49C" />

        {/* head */}
        <ellipse cx="160" cy="140" rx="58" ry="62" fill="#F0C49C" />

        {/* short hair, forehead showing */}
        <path
          d="M102 136 Q98 70 160 66 Q222 70 218 136
             Q216 104 188 97 Q160 91 134 99 Q108 106 102 136 Z"
          fill="#2B2B33"
        />

        {/* brows */}
        <path
          d="M128 127 q10 -5 20 -2"
          stroke="#2B2B33"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M172 125 q10 -3 20 2"
          stroke="#2B2B33"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* eyes */}
        <circle cx="140" cy="150" r="4.5" fill="#2B2B33" />
        <circle cx="180" cy="150" r="4.5" fill="#2B2B33" />

        {/* round-octagon glasses */}
        <rect
          x="123"
          y="136"
          width="34"
          height="28"
          rx="9"
          fill="#FFFDF8"
          fillOpacity="0.18"
          stroke="#FF7E6B"
          strokeWidth="3"
        />
        <rect
          x="163"
          y="136"
          width="34"
          height="28"
          rx="9"
          fill="#FFFDF8"
          fillOpacity="0.18"
          stroke="#FF7E6B"
          strokeWidth="3"
        />
        <path
          d="M157 145 Q160 141 163 145"
          stroke="#FF7E6B"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M123 147 L105 143"
          stroke="#FF7E6B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M197 147 L215 143"
          stroke="#FF7E6B"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* smile + blush */}
        <path
          d="M148 172 q12 10 24 0"
          stroke="#2B2B33"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="120" cy="166" rx="8" ry="5" fill="#FFAE94" opacity="0.6" />
        <ellipse cx="200" cy="166" rx="8" ry="5" fill="#FFAE94" opacity="0.6" />

        {/* ——— Momo, peeking over the shoulder ——— */}
        {/* ears */}
        <path d="M192 188 L198 158 L214 178 Z" fill="#2B2B33" />
        <path d="M226 176 L242 156 L246 184 Z" fill="#2B2B33" />
        <path d="M197 182 L200 167 L208 177 Z" fill="#FFAE94" opacity="0.7" />
        <path d="M230 174 L238 164 L240 180 Z" fill="#FFAE94" opacity="0.7" />
        {/* head */}
        <ellipse cx="219" cy="206" rx="31" ry="27" fill="#2B2B33" />
        {/* big yellow-ringed eyes */}
        <circle cx="207" cy="203" r="7.5" fill="#FFC59E" />
        <circle cx="231" cy="203" r="7.5" fill="#FFC59E" />
        <circle cx="207" cy="203" r="3.8" fill="#2B2B33" />
        <circle cx="231" cy="203" r="3.8" fill="#2B2B33" />
        <circle cx="209" cy="201" r="1.4" fill="#FFFDF8" />
        <circle cx="233" cy="201" r="1.4" fill="#FFFDF8" />
        {/* nose */}
        <path d="M216 214 L222 214 L219 218 Z" fill="#FF7E6B" />
        {/* whiskers */}
        <g
          stroke="#FFFDF8"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        >
          <path d="M190 206 l-16 -4" />
          <path d="M190 213 l-16 3" />
          <path d="M248 206 l16 -4" />
          <path d="M248 213 l16 3" />
        </g>
      </g>

      {/* floating music notes */}
      <g fill="#6FB7B7">
        <circle cx="45" cy="77" r="6" />
        <rect x="49" y="51" width="3.5" height="27" rx="1.75" />
        <path d="M49 51 q10 2 12 9 l0 -7 q-4 -6 -12 -8 z" />
      </g>
      <g fill="#6FB7B7" opacity="0.65" transform="translate(-8 44) scale(0.72)">
        <circle cx="45" cy="77" r="6" />
        <rect x="49" y="51" width="3.5" height="27" rx="1.75" />
        <path d="M49 51 q10 2 12 9 l0 -7 q-4 -6 -12 -8 z" />
      </g>
    </svg>
  );
}
