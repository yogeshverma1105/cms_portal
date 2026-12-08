import type { ReactNode } from "react";

interface InfoPillProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function InfoPill({
  icon,
  label,
  value,
}: InfoPillProps) {
  return (
    <div className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-[#e6eefb] px-3 py-2 sm:min-h-13 sm:px-3.5">
      <span className="shrink-0 text-[#2b5fd9]">
        {icon}
      </span>

      <div className="min-w-0 leading-tight">
        <p className="text-[10px] font-medium text-[#13224f]">
          {label}
        </p>

        <p className="truncate text-[12px] font-extrabold text-[#13224f] sm:text-[12.5px]">
          {value}
        </p>
      </div>
    </div>
  );
}