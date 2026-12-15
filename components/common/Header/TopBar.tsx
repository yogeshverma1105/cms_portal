"use client";

import { useState } from "react";
import { Phone, Mail } from "lucide-react";
import { useFontSize } from "@/context/FontSizeContext";

export default function TopBar() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  // const [fontSize, setFontSize] = useState<"small" | "normal" | "large">("normal");
    // Global Font Size Context
  const { fontSize, setFontSize } = useFontSize();

  return (
    <div
      className="
        flex flex-nowrap items-center justify-start gap-x-6
        overflow-x-auto whitespace-nowrap
        bg-linear-to-r from-[#0866c6] to-[#082f70] px-4 py-1 text-white sm:px-6 lg:justify-between lg:px-10
        [scrollbar-none] [&::-webkit-scrollbar]:hidden
      "
    >
      {/* Contact Details */}
      <div className="flex shrink-0 items-center gap-x-6 text-xs font-semibold sm:text-sm">
        <a
          href="tel:18002331266"
          className="flex shrink-0 items-center gap-2 hover:text-blue-200"
        >
          <Phone size={19} fill="currentColor" />
          <span>1800-233-1266 / 1912 (Toll Free)</span>
        </a>

        <span className="h-7 w-px shrink-0 bg-white/30" />

        <a
          href="mailto:mpez.consent@mpez.gov.in"
          className="flex shrink-0 items-center gap-2 hover:text-blue-200"
        >
          <Mail size={20} />
          <span>mpez.consent@mpez.gov.in</span>
        </a>
      </div>

      {/* Accessibility Controls */}
      <div className="flex shrink-0 items-center gap-3">
        {/* Language */}
        <div className="flex shrink-0 overflow-hidden rounded-xl border-2 border-blue-400 bg-white text-xs font-bold">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`px-4 py-1 transition ${
              language === "en"
                ? "bg-linear-to-r from-[#0866c6] to-[#082f70] text-white hover:from-[#0757aa] hover:to-[#06265c] shadow-md hover:shadow-lg"
                : "text-[#103982] hover:bg-blue-50"
            }`}
          >
            English
          </button>

          <button
            type="button"
            onClick={() => setLanguage("hi")}
            className={`px-4 py-1 transition ${
              language === "hi"
                ? "bg-[#1767e8] text-white"
                : "text-[#103982] hover:bg-blue-50"
            }`}
          >
            हिन्दी
          </button>
        </div>

        {/* Font Size */}
        <div className="flex shrink-0 items-center gap-1.5">
          {(["small", "normal", "large"] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setFontSize(size)}
              aria-label={`Set ${size} font size`}
              className={`h-7 min-w-11 shrink-0 rounded-lg border-2 border-blue-400 bg-white px-2 text-xs font-bold text-[#103982] transition hover:bg-blue-50 ${
                fontSize === size ? "ring-2 ring-blue-300" : ""
              }`}
            >
              {size === "small" ? "A-" : size === "normal" ? "A" : "A+"}
            </button>
          ))}
        </div>
        

      </div>
    </div>
  );
}