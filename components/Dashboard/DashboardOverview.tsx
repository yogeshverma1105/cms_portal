"use client";

import {
  User,
  LogIn,
  ShieldCheck,
  Phone,
  Fingerprint,
  CreditCard,
  Check,
  Hourglass,
} from "lucide-react";

import InfoPill from "./InfoPill";
import StatCard from "./StatCard";
import Wave from "./Wave";
import TowerIcon from "./TowerIcon";

interface DashboardOverviewProps {
  consumerName: string;
  mobileNumber: string;
  aadhaar: string;
  pan: string;
  counts: {
    total: number;
    completed: number;
    pending: number;
  };
  handleConsumerLogout: () => void;
}

export default function DashboardOverview({
  consumerName,
  mobileNumber,
  aadhaar,
  pan,
  counts,
  handleConsumerLogout,
}: DashboardOverviewProps) {
  const CARD =
    "rounded-[14px] border border-white bg-white/90 shadow-[0_2px_10px_rgba(90,110,180,0.13)]";

  const NAVY = "text-[#13224f]";

  return (
    <div className="space-y-2 sm:space-y-2.5">

      {/* Welcome Header */}
      <header
        className={`flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-2 ${CARD}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dbe8fb] text-[#2b5fd9]">
            <User size={21} />
          </div>

          <div className="min-w-0 leading-tight">
            <h1 className={`text-[13px] font-extrabold sm:text-[15px] ${NAVY}`}>
              Welcome back, {consumerName}
            </h1>

            <p className="mt-1 text-[10px] leading-relaxed text-[#3d4b73] sm:text-[11px]">
              Manage your consent independently for each electricity connection.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleConsumerLogout}
          className={`flex h-9 w-full border shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-[11.5px] font-extrabold shadow-[0_2px_8px_rgba(90,110,180,0.22)] transition hover:bg-slate-50 sm:h-8 sm:w-auto ${NAVY}`}
        >
          <LogIn size={15} />
          Logout 
        </button>
      </header>

      {/* Demo Warning */}
      <div className="flex min-h-8.5 items-start gap-2 rounded-lg border border-[#f1d36b] bg-[#fff8d9] px-3 py-2 text-[10px] leading-relaxed text-[#2a3050] sm:min-h-7.5 sm:items-center sm:text-[10.5px]">
        <ShieldCheck
          size={15}
          className="mt-0.5 shrink-0 text-[#e07b1a] sm:mt-0"
        />

        <p>
          Demonstration data only — names, addresses, identifiers and consent
          records are fictional.
        </p>
      </div>

      {/* Consumer Profile */}
      <section
        className={`relative flex flex-col gap-4 overflow-hidden p-3 sm:p-4 lg:flex-row lg:items-center lg:gap-5 ${CARD}`}
      >
        <div className="pointer-events-none absolute -right-6 -top-5 h-14 w-40 rounded-[50%] bg-linear-to-l from-[#b9cdf7] to-transparent opacity-80" />

        <div className="relative flex min-w-0 items-center gap-3 lg:w-80 lg:shrink-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbe8fb] text-[#2b5fd9]">
            <User size={22} />
          </div>

          <div className="min-w-0 leading-tight">
            <p className={`text-[10px] font-bold ${NAVY}`}>
              Consumer Profile
            </p>

            <p className={`mt-0.5 truncate text-[14px] font-extrabold sm:text-[15px] ${NAVY}`}>
              {consumerName}
            </p>

            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#dff4e6] py-0.5 pl-1 pr-2 text-[9px] font-bold text-[#17603a]">
              <span className="flex h-3.25 w-3.25 items-center justify-center rounded-full bg-[#1fa35a] text-white">
                <Check size={9} strokeWidth={4} />
              </span>
              Verified demo profile
            </span>
          </div>
        </div>

        <div className="relative grid  flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3  lg:gap-2.75">
          <InfoPill
            icon={<Phone size={18} fill="currentColor" strokeWidth={1.5} />}
            label="Mobile Number"
            value={mobileNumber}
          />

          <InfoPill
            icon={<Fingerprint size={18} strokeWidth={2} />}
            label="Aadhaar"
            value={aadhaar}
          />

          <InfoPill
            icon={<CreditCard size={18} strokeWidth={2} />}
            label="PAN"
            value={pan}
          />
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-2 gap-2 sm:gap-2.5 xl:grid-cols-3">
        <StatCard
          value={counts.total}
          label="Total Connections"
          wave={<Wave id="w-blue" from="#cfe0fb" to="#9fbcf2" />}
          icon={
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-[#3f8cf2] to-[#1d58d6] shadow-[0_3px_8px_rgba(37,99,235,0.35)] sm:h-10 sm:w-10">
              <TowerIcon />
            </span>
          }
        />

        <StatCard
          value={counts.completed}
          label="Consent Completed"
          wave={<Wave id="w-green" from="#d9f3e0" to="#a9e3b9" />}
          icon={
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d3f0dc] sm:h-10 sm:w-10">
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#1fa35a] text-white shadow-[0_2px_5px_rgba(31,163,90,0.4)]">
                <Check size={17} strokeWidth={3.5} />
              </span>
            </span>
          }
        />

        <StatCard
          value={counts.pending}
          label="Pending for Consent"
          wave={<Wave id="w-amber" from="#fdf1c9" to="#f6dd8a" />}
          icon={
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-[#fde6bd] to-[#fbd592] sm:h-10 sm:w-10">
              <Hourglass
                size={22}
                className="text-[#e0731a]"
                strokeWidth={2.4}
              />
            </span>
          }
        />
      </section>
    </div>
  );
}