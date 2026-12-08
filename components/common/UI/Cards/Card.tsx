
"use client";

import type { ReactNode } from "react";
import   { type consumerConsentIvrsDetails } from "@/components/services/getConsumerConsent"



import {
  RadioTower,
  UserRound,
  MapPin,
  Check,
  Clock3,
  Eye,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import Button from "../Button";

/* ---------- Types ---------- */





export interface ConsumerCardProps {
  consumerDetails: any;
  onConsumerAction?: (connection: any, action: string) => void;
  className?: string;
  consumerConsentDetails?: consumerConsentIvrsDetails ;
  status: any;
}

/* ---------- Status Configuration ---------- */

const STATUS_CONFIG: Record<
  string,
  {
    bg: string;
    text: string;
    icon: ReactNode;
    name:string
  }
> = {
  true: {
    bg: "bg-[#dcfce7]",
    text: "text-[#166534]",
    icon: <Check size={13} strokeWidth={3} />,
    name:"Completed"
  },
  false: {
    bg: "bg-[#fff1d6]",
    text: "text-[#b45309]",
    icon: <Clock3 size={13} strokeWidth={2.5} />,
    name:"Pending"
  },
};

/* ---------- Info Row ---------- */

interface InfoRowProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex w-9 shrink-0 items-center justify-center text-[#2864b7]">
        {icon}
      </div>

      <div className="min-w-0 flex-1 leading-tight">
        <p className="text-[10px] font-medium text-[#68758d] sm:text-[11px]">
          {label}
        </p>

        <p className="mt-0.5 wrap-break-word text-[12px] font-bold leading-snug text-[#172b52] sm:text-[13px]">
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
}

/* ---------- Main Consumer Card ---------- */

export default function ConsumerCard({
  consumerDetails,
  status = "Not Started",
  onConsumerAction,
  className = "",
  consumerConsentDetails
}: ConsumerCardProps) {
  const statusConfig = STATUS_CONFIG[status];




const hasConsents = (consumerConsentDetails?.consents?.length ?? 0) > 0;

const actions = [
  {
    id: "history",
    label: "View History",
    icon: <Eye size={14} />,
    variant: "outline" as const,
    disabled: !hasConsents,
  },
  {
    id: "consent",
    label: "Give Consent",
    icon: <ShieldCheck size={14} />,
    variant: "primary" as const,
    disabled: hasConsents,
  },
  {
    id: "reconsent",
    label: "Re-consent",
    icon: <RefreshCw size={13} />,
    variant: "outline" as const,
    disabled: !hasConsents,
  },
];

  const handleAction = (action: string) => {
    onConsumerAction?.(consumerDetails, action);
  };

  return (
    <article
      className={`
        group relative w-full min-w-0
        overflow-hidden rounded-[17px]
        border border-[#dbe5f3]
        bg-white p-3
        shadow-[0_3px_12px_rgba(35,73,130,0.12)]
        transition-all duration-200
        hover:shadow-[0_5px_18px_rgba(35,73,130,0.16)]
        sm:rounded-[19px] sm:p-4
        ${className}
      `}
    >
      {/* IVRS Header */}

      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-[#edf1f7] pb-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f0ff] text-[#2864b7]">
            <RadioTower size={21} strokeWidth={2} />
          </div>

          <div className="min-w-0 leading-tight">
            <p className="text-[10px] font-medium text-[#68758d] sm:text-[11px]">
              IVRS Number
            </p>

            <p className="mt-0.5 truncate text-[15px] font-extrabold tracking-wide text-[#142b57] sm:text-[17px]">
              {consumerDetails.consumer_no}
            </p>
          </div>
        </div>

        {/* Status Badge */}

        <span
          className={`
            inline-flex shrink-0 items-center gap-1.5
            rounded-full px-2.5 py-1.5
            text-[10px] font-bold
            sm:px-3 sm:text-[11px]
            ${statusConfig.bg}
            ${statusConfig.text}
          `}
        >
          {statusConfig.name}
         
        </span>
      </div>

      {/* Consumer Information */}

      <div className="space-y-2.5 py-2.5">
        <InfoRow
          icon={<UserRound size={19} strokeWidth={2} />}
          label="Consumer Name"
          value={consumerDetails.consumer_name}
        />

        <InfoRow
          icon={<MapPin size={20} strokeWidth={2} />}
          label="Address"
          value={consumerDetails.address_1}
        />
      </div>

      {/* Action Buttons */}

      <div className="grid grid-cols-3 gap-2 border-t border-[#edf1f7] pt-2.5">
        {actions.map((action) => (
          <Button
            key={action.id}
            type="button"
            variant={action.variant}
            size="sm"
            leftIcon={action.icon}
            onClick={() => handleAction(action.id)}
            disabled={action.disabled}
            className={`
              min-w-0 rounded-lg px-1.5 py-2
              disabled:cursor-not-allowed disabled:opacity-40
              text-[10px] font-bold
              sm:gap-1.5 sm:px-2 sm:text-[11px]
            `}
          >
            <span className="truncate">{action.label}</span>
          </Button>
        ))}
      </div>
    </article>
  );
}
