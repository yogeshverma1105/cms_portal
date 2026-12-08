
"use client";

import { Megaphone } from "lucide-react";

const notices = [
  "Manage your consent, service updates and notifications securely.",
  "Your data, your control.",
  "Consent Management System is now live.",
  "Manage your consent requests easily through the CMS Portal.",
];

export default function NoticeBar() {
  return (
    <div className="flex h-[50px] items-center overflow-hidden bg-[#103982] text-white">

      {/* Notice Label */}
      <div className="z-10 flex h-full shrink-0 items-center gap-2 rounded-r-full border-r border-blue-300/40 bg-[#1767e8] px-5 font-bold shadow-md">
        <Megaphone size={21} />
        <span className="text-sm tracking-wide">NOTICES</span>
      </div>

      {/* Scrolling Notices */}
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="notice-marquee flex w-max items-center">
          {[...notices, ...notices].map((notice, index) => (
            <div
              key={index}
              className="flex h-[50px] shrink-0 items-center gap-4 border-r border-blue-300/30 px-7 text-sm font-medium sm:text-base"
            >
              <span className="text-lg">•</span>
              <span className="whitespace-nowrap">{notice}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .notice-marquee {
          animation: notice-scroll 35s linear infinite;
        }

        .notice-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes notice-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notice-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
