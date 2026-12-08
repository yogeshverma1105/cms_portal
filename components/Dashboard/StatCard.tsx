import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  value: number;
  label: string;
  wave: ReactNode;
}

export default function StatCard({
  icon,
  value,
  label,
  wave,
}: StatCardProps) {
  return (
    <div className="relative flex min-h-19 min-w-0 items-center gap-2.5 overflow-hidden rounded-[14px] border border-white bg-white/90 px-3 py-3 shadow-[0_2px_10px_rgba(90,110,180,0.13)] sm:min-h-21 sm:gap-3 sm:px-3.5">
      {wave}

      <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10">
        {icon}
      </div>

      <div className="relative z-10 min-w-0 leading-tight">
        <p className="text-[19px] font-extrabold text-[#13224f] sm:text-[21px]">
          {value}
        </p>

        <p className="text-[9px] font-medium text-[#13224f] sm:text-[10px]">
          {label}
        </p>
      </div>
    </div>
  );
}