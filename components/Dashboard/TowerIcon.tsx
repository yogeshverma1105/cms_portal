interface TowerIconProps {
  size?: number;
  color?: string;
}

export default function TowerIcon({
  size = 26,
  color = "white",
}: TowerIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v3" />
      <path d="M8 5h8" />
      <path d="M12 5 9.5 12h5L12 5Z" />
      <path d="M3 9h18" />
      <path d="M9.5 12 7 22" />
      <path d="M14.5 12 17 22" />
      <path d="M8.2 17h7.6" />
      <path d="m9 17 6 5" />
      <path d="m15 17-6 5" />
    </svg>
  );
}