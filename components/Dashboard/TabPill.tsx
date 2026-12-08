import type { ReactNode } from "react";

interface TabPillProps {
  active: boolean;
  onClick: () => void;
  icon?: ReactNode;
  children: ReactNode;
}

export default function TabPill({
  active,
  onClick,
  icon,
  children,
}: TabPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`
        inline-flex h-8 items-center justify-center gap-1.5
        rounded-full px-4 text-[11.5px] font-extrabold
        transition-all duration-200
        sm:h-8.5 sm:px-5 sm:text-[12.5px]
        ${
          active
            ? "border border-[#0b3f94] bg-linear-to-b from-[#1765d1] to-[#07377f] text-white shadow-[0_3px_8px_rgba(20,75,160,0.35)]"
            : "border border-white bg-white text-[#13224f] shadow-[0_2px_8px_rgba(90,110,180,0.18)] hover:bg-[#f3f7fe]"
        }
      `}
    >
      {icon}
      {children}
    </button>
  );
}