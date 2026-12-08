interface WaveProps {
  id: string;
  from: string;
  to: string;
}

export default function Wave({
  id,
  from,
  to,
}: WaveProps) {
  return (
    <svg
      className="pointer-events-none absolute bottom-0 right-0"
      width="120"
      height="34"
      viewBox="0 0 120 34"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0" stopColor={from} stopOpacity="0" />
          <stop offset="1" stopColor={to} stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <path
        d="M0 34 C30 30 55 18 80 12 C98 8 110 6 120 2 L120 34 Z"
        fill={`url(#${id})`}
      />

      <path
        d="M20 34 C50 32 75 24 100 20 C110 18 116 17 120 16 L120 34 Z"
        fill={`url(#${id})`}
        opacity="0.6"
      />
    </svg>
  );
}