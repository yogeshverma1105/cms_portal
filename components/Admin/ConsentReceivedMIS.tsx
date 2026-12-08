
"use client";

import { useState } from "react";
import { CalendarDays, ShieldCheck, RotateCcw, Clock } from "lucide-react";

type Period = "7" | "30" | "365";

const misData = {
  "7": {
    received: 12500,
    active: 11800,
    revoked: 700,
    label: "Last 7 Days",
  },
  "30": {
    received: 52000,
    active: 49500,
    revoked: 2500,
    label: "Last 1 Month",
  },
  "365": {
    received: 620000,
    active: 590000,
    revoked: 30000,
    label: "Last 1 Year",
  },
};

export default function ConsentReceivedMIS() {
  const [period, setPeriod] = useState<Period>("7");
  const data = misData[period];

  const cards = [
    {
      title: "Consent Received",
      value: data.received,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      title: "Active Consent",
      value: data.active,
      icon: ShieldCheck,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
    },
    {
      title: "Revoked Consent",
      value: data.revoked,
      icon: RotateCcw,
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-100",
    },
  ];

  return (
    <section className="rounded-2xl border border-[#dce6f3] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-extrabold text-[#142b57]">
            Consent Received MIS
          </h2>
          <p className="mt-1 text-xs text-[#78869d]">
            Monitor consent submissions by selected time period
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["7", "30", "365"] as Period[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPeriod(item)}
              className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                period === item
                  ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                  : "border-[#dce5f1] bg-white text-[#52627c] hover:bg-blue-50"
              }`}
            >
              {misData[item].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className={`rounded-xl border ${card.border} p-4`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#71809b]">
                  {card.title}
                </p>
                <div className={`rounded-lg p-2 ${card.bg} ${card.color}`}>
                  <Icon size={18} />
                </div>
              </div>

              <h3 className={`mt-3 text-2xl font-extrabold ${card.color}`}>
                {card.value.toLocaleString("en-IN")}
              </h3>

              <p className="mt-1 text-[11px] text-[#8794aa]">
                {data.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
        <Clock size={16} className="mt-0.5 shrink-0" />
        <p>
          Consent received count represents submissions during the selected
          period. Revocation does not delete the original consent history.
        </p>
      </div>
    </section>
  );
}
