
"use client";
import {type  consent } from "@/components/services/getConsumerConsent";
import {
  MessageCircle,
  CreditCard,
  Landmark,
  Wrench,
  FileEdit,
  MessageSquare,
  Mail,
  Bell,
  type LucideIcon,
} from "lucide-react";


interface ConsentCardProps {
  consent: any;
  selectedValue?: "yes" | "no";
  onChange: (id: number, value: "yes" | "no") => void;
  index?: number;
}

const iconMap: Record<string, LucideIcon> = {
  "message-circle": MessageCircle,
  "credit-card": CreditCard,
  landmark: Landmark,
  wrench: Wrench,
  "file-edit": FileEdit,
  "message-square": MessageSquare,
  mail: Mail,
  bell: Bell,
};

export default function ConsentCard({
  consent,
  selectedValue,
  onChange,
  index,
}: ConsentCardProps) {
  const Icon = iconMap[consent.consent_icon] || MessageCircle;

  return (
    <div className="w-full rounded-xl border border-[#dce4ef] bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md">

      {/* Heading and Icon */}
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1765c5]">
          <Icon size={20} strokeWidth={2} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {index !== undefined && (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef4ff] text-xs font-bold text-[#1765c5]">
                {index}
              </span>
            )}

            <h3 className="text-sm font-bold text-[#142b50]">
              {consent.consent_heading}
            </h3>
          </div>

          <p className="mt-2 text-xs leading-5 text-[#64748b]">
            {consent.consent_description}
          </p>
        </div>
      </div>

      {/* Consent Options */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">

        {/* Yes Option */}
        <label
          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-3 transition ${
            selectedValue === "yes"
              ? "border-[#1765c5] bg-[#eff6ff]"
              : "border-[#dce4ef] hover:border-blue-300"
          }`}
        >
          <input
            type="radio"
            name={`consent-${consent.id}`}
            value="yes"
            checked={selectedValue === "yes"}
            onChange={() => onChange(consent.id, "yes")}
            className="h-4 w-4 accent-[#1765c5]"
          />

          <span className="text-xs font-semibold text-[#263b5c]">
            Yes, I agree
          </span>
        </label>

        {/* No Option */}
        <label
          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-3 transition ${
            selectedValue === "no"
              ? "border-red-300 bg-red-50"
              : "border-[#dce4ef] hover:border-red-200"
          }`}
        >
          <input
            type="radio"
            name={`consent-${consent.id}`}
            value="no"
            checked={selectedValue === "no"}
            onChange={() => onChange(consent.id, "no")}
            className="h-4 w-4 accent-red-500"
          />

          <span className="text-xs font-semibold text-[#263b5c]">
            No, do not share
          </span>
        </label>
      </div>
    </div>
  );
}
