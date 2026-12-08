const Illustration = () => (
  <svg viewBox="0 0 510 540" className="block h-auto w-full" aria-hidden="true">
    <defs>
      <linearGradient id="gShield" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3d93f5" />
        <stop offset="1" stopColor="#0f45b8" />
      </linearGradient>
      <linearGradient id="gScreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b82e6" />
        <stop offset="1" stopColor="#1d4fb8" />
      </linearGradient>
      <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7ed957" />
        <stop offset="1" stopColor="#2f9e3f" />
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx="0"
          dy="8"
          stdDeviation="8"
          floodColor="#10285e"
          floodOpacity=".25"
        />
      </filter>
    </defs>

    <path
      d="M40 330C20 220 120 120 260 130c140 10 240 80 250 190s-120 150-250 150S60 430 40 330z"
      fill="#fff"
      opacity=".45"
    />

    <g stroke="#8fb0de" strokeWidth="3" fill="none" opacity=".75">
      <path d="M170 20 120 250M170 20l50 230M140 110h60M128 180h84M120 250h100M150 70l40 40m0-40-40 40m-12 70 64 40m0-40-64 40" />
    </g>
    <g stroke="#8fb0de" strokeWidth="2.5" fill="none" opacity=".6">
      <path d="M345 90 318 220M345 90l27 130M330 150h30M322 200h46" />
    </g>

    <g filter="url(#soft)">
      <path d="M96 190 420 170 440 400 112 420z" fill="url(#gScreen)" />
      <path d="M112 206 408 190 424 384 124 402z" fill="#cfe1fa" />
      <g fill="#fff" opacity=".7">
        <rect x="132" y="222" width="60" height="8" rx="4" />
        <rect x="132" y="244" width="90" height="8" rx="4" />
        <rect x="132" y="266" width="70" height="8" rx="4" />
      </g>
      <path
        d="M40 428 440 416 520 446 70 470z"
        fill="#e6f0fd"
        stroke="#b9d0f0"
      />
      <path
        d="M200 440h220"
        stroke="#b9d0f0"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>

    <g transform="rotate(6 280 220)" filter="url(#soft)">
      <rect x="190" y="60" width="200" height="320" rx="6" fill="#fff" />
      <path
        d="M290 92c22 10 34 8 38 8 0 34-10 46-38 58-28-12-38-24-38-58 4 0 16 2 38-8z"
        fill="#17a34a"
      />
      <path
        d="m276 124 11 11 20-21"
        stroke="#fff"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="290"
        y="200"
        textAnchor="middle"
        fontWeight="800"
        fontSize="24"
        fill="#10285e"
      >
        Consent
      </text>
      {[230, 268, 306].map((y) => (
        <g key={y}>
          <rect x="214" y={y} width="24" height="24" rx="5" fill="#17a34a" />
          <path
            d={`m220 ${y + 12} 5 5 9-10`}
            stroke="#fff"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <rect
            x="250"
            y={y + 7}
            width="110"
            height="7"
            rx="3.5"
            fill="#9fb3d1"
          />
        </g>
      ))}
    </g>

    <g filter="url(#soft)">
      <path
        d="M390 300c44 16 70 10 88 10 0 80-26 118-88 150-62-32-88-70-88-150 18 0 44 6 88-10z"
        fill="url(#gShield)"
        stroke="#fff"
        strokeWidth="8"
      />
      <path
        d="M390 324c32 12 52 8 64 8 0 58-18 86-64 110-46-24-64-52-64-110 12 0 32 4 64-8z"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        opacity=".6"
      />
      <rect x="366" y="378" width="48" height="40" rx="7" fill="#fff" />
      <path
        d="M373 378v-12a17 17 0 0 1 34 0v12"
        stroke="#fff"
        strokeWidth="8"
        fill="none"
      />
      <circle cx="390" cy="394" r="5" fill="#1346b5" />
      <rect x="388" y="396" width="4" height="12" fill="#1346b5" />
    </g>

    <g>
      <path
        d="M92 400C60 360 66 320 108 300c16 40 8 80-16 100z"
        fill="url(#gLeaf)"
      />
      <path
        d="M100 400c10-50 40-80 86-86 4 40-24 76-86 86z"
        fill="url(#gLeaf)"
      />
      <path d="M96 400c-10-30-28-50-54-56 0 30 20 50 54 56z" fill="#5cc049" />
      <path d="M70 400h60l-8 52H78z" fill="#fff" stroke="#d3e0f2" />
    </g>
  </svg>
);

export default Illustration;
