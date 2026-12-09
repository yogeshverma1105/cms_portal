import {
  MessageCircle,
  CreditCard,
  Landmark,
  Wrench,
  FileEdit,
  MessageSquare,
  Mail,
  Bell,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";


import {ConsumerDetails} from "@/lib/type/auth";
// ---------- Types ----------
export interface ConsentDetail {
  id: number;
  consent_heading: string;
  consent_description: string;
  consent_icon: string;
  action: boolean;
  [key: string]: any;
}

type ConsentAnswer = "yes" | "no";

interface ConsumerRow {
  consumer_no: string;
  consumer_name: string;
  address_1: string;
  [key: string]: any;
}



interface BulkConsentProps {
  consentDetails: ConsentDetail[];
  isConsentLoading: boolean;
  consentBulkAnswers: Record<number, ConsentAnswer>;
  consumerDetails: ConsumerDetails  | null
  handleBulkConsentAnswer: (id: number, value: ConsentAnswer) => void;
  handleBulkGiveConsent: () => void;
  closeConnectionModal: () => void;
}

// API ka icon string -> lucide component
const ICON_MAP: Record<string, LucideIcon> = {
  "message-circle": MessageCircle,
  "credit-card": CreditCard,
  landmark: Landmark,
  wrench: Wrench,
  "file-edit": FileEdit,
  "message-square": MessageSquare,
  mail: Mail,
  bell: Bell,
};

// Itne se zyada records hon to list scroll hogi
const SCROLL_LIMIT = 8;

export default function BulkConsent({
  consentDetails,
  isConsentLoading,
  consentBulkAnswers,
  consumerDetails,
  handleBulkConsentAnswer,
  handleBulkGiveConsent,
  closeConnectionModal,
}: BulkConsentProps) {
console.log("consentDetails:", consentDetails);
console.log("Is Array:", Array.isArray(consentDetails));
console.log("Consent Length:", consentDetails?.length);
  const isConsentGiven = (item: ConsentDetail) =>
    consentBulkAnswers[item.id] === "yes";

  const grantedCount = consentDetails.filter(isConsentGiven).length;

  
  const consumers = consumerDetails?.consumer_no ?? [];
  const mobileNo = consumerDetails?.primary_mobile_no ?? "";
  const hasManyConsumers = consumers.length > SCROLL_LIMIT;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* ---------- Consent Instructions ---------- */}
      <div className="rounded-xl border border-[#dbe5f3] bg-white p-3 sm:p-4">
        <h3 className="text-[13px] font-extrabold text-[#142b57] sm:text-sm">
          Consent Information
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#68758d] sm:mt-2">
          Please review the following consent details and select whether you
          agree to share the information.
        </p>
      </div>

      {/* ---------- 1. CONSUMER DETAILS ---------- */}
      {consumers.length === 0 ? (
        <div className="rounded-xl border border-[#d6e2f5] bg-white px-3 py-6 text-center text-sm text-gray-500">
          No IVRS connections found.
        </div>
      ) : (
        <>
          {/* Mobile (< md): cards. 8 se zyada hon to vertical scroll */}
          {hasManyConsumers && (
            <p className="text-[11px] text-[#68758d] md:hidden">
              {consumers.length} connections found, scroll to see all
            </p>
          )}
          <ul
            className={`space-y-2.5 md:hidden ${
              hasManyConsumers
                ? "max-h-[50vh] overflow-y-auto overscroll-contain pr-1"
                : ""
            }`}
          >
            {consumers.map((item, index) => (
              <li
                key={`${item.consumer_no}-${index}`}
                className="rounded-xl border border-[#d6e2f5] bg-white p-3 text-[13px] text-blue-900 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#e6f0fd] px-2 py-0.5 text-[11px] font-semibold text-[#2864b7]">
                    #{index + 1}
                  </span>
                  <span className="break-all text-right font-semibold">
                    {item.consumer_no}
                  </span>
                </div>

                <dl className="mt-2.5 grid grid-cols-[84px_1fr] gap-x-2 gap-y-1.5 text-[12.5px]">
                  <dt className="text-[#68758d]">Name</dt>
                  <dd className="wrap-break-word font-medium">
                    {item.consumer_name}
                  </dd>

                  <dt className="text-[#68758d]">Mobile</dt>
                  <dd className="font-medium">{mobileNo}</dd>

                  <dt className="text-[#68758d]">Address</dt>
                  <dd className="wrap-break-word">{item.address_1}</dd>
                </dl>
              </li>
            ))}
          </ul>

          {/* Tablet / Desktop (>= md): table. 8 se zyada hon to scroll + sticky header */}
          <div
            className={`hidden overflow-x-auto rounded-xl border border-[#d6e2f5] bg-white md:block ${
              hasManyConsumers ? "max-h-93 overflow-y-auto" : ""
            }`}
          >
            <table className="w-full border-collapse text-left text-[13px] lg:text-[13.5px]">
              <thead>
                <tr className="text-white">
                  <th className="sticky top-0 z-10 whitespace-nowrap bg-[#2864b7] px-3 py-2.5 font-semibold">
                    S.No
                  </th>
                  <th className="sticky top-0 z-10 whitespace-nowrap bg-[#2864b7] px-3 py-2.5 font-semibold">
                    IVRS Number
                  </th>
                  <th className="sticky top-0 z-10 whitespace-nowrap bg-[#2864b7] px-3 py-2.5 font-semibold">
                    Consumer Name
                  </th>
                  <th className="sticky top-0 z-10 whitespace-nowrap bg-[#2864b7] px-3 py-2.5 font-semibold">
                    Mobile Number
                  </th>
                  <th className="sticky top-0 z-10 bg-[#2864b7] px-3 py-2.5 font-semibold">
                    Address
                  </th>
                </tr>
              </thead>

              <tbody>
                {consumers.map((item, index) => (
                  <tr
                    key={`${item.consumer_no}-${index}`}
                    className="border-t border-[#e3ebf8] text-blue-900 odd:bg-white even:bg-[#f6f9fe] hover:bg-[#eaf2fd]"
                  >
                    <td className="px-3 py-2.5">{index + 1}</td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-medium">
                      {item.consumer_no}
                    </td>
                    <td className="px-3 py-2.5">{item.consumer_name}</td>
                    <td className="whitespace-nowrap px-3 py-2.5">
                      {mobileNo}
                    </td>
                    <td
                      className="max-w-50 truncate px-3 py-2.5 lg:max-w-65"
                      title={item.address_1}
                    >
                      {item.address_1}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ---------- 2. CONSENT CARDS ---------- */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <ShieldCheck size={22} className="shrink-0 text-[#2864b7]" />
            <h3 className="text-[14px] font-extrabold text-[#142b57] sm:text-[16px] lg:text-[17px]">
              Manage Your Consents
            </h3>
          </div>

          <span className="rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-[#2864b7] shadow-sm sm:text-[12px]">
            {grantedCount} / {consentDetails.length} Active
          </span>
        </div>

        {/* 1 col mobile -> 2 col sm -> 3 col lg -> 4 col 2xl */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {consentDetails?.map((item) => {
            const Icon = ICON_MAP[item.consent_icon] ?? ShieldCheck; // fallback icon
            const isGiven = isConsentGiven(item);

            return (
              <div
                key={item.id}
                className={`flex min-w-0 flex-col rounded-[14px] border bg-white p-3.5 shadow-sm transition hover:shadow-md ${
                  isGiven ? "border-[#bfe3cd]" : "border-[#d6e2f5]"
                }`}
              >
                {/* Icon + toggle */}
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isGiven
                        ? "bg-green-100 text-green-700"
                        : "bg-[#e6f0fd] text-[#2864b7]"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.9} />
                  </div>

                  {/* Padding se touch area bada (mobile friendly) */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isGiven}
                    aria-label={`Toggle ${item.consent_heading}`}
                    onClick={() =>
                      handleBulkConsentAnswer(item.id, isGiven ? "no" : "yes")
                    }
                    className="-m-2 shrink-0 rounded-full p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2864b7] focus-visible:ring-offset-1"
                  >
                    <span
                      className={`relative block h-6 w-11 rounded-full transition-colors ${
                        isGiven ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                          isGiven ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                </div>

                {/* Heading + description */}
                <h4 className="mt-3 wrap-break-word text-[14px] font-bold text-[#142b57]">
                  {item.consent_heading} 
                </h4>
                <p className="mt-1 flex-1 wrap-break-word text-[12px] leading-relaxed text-[#475577]">
                  {item.consent_description}
                </p>

                {/* Status badge */}
                <span
                  className={`mt-3 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isGiven
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {isGiven ? "Consent Given" : "Not Given"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---------- Footer ---------- */}
      <div className="sticky bottom-0 -mx-1 flex flex-col-reverse gap-2 border-t border-[#e2eaf5] bg-white/95 px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:static sm:mx-0 sm:flex-row sm:justify-end sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-4 sm:backdrop-blur-none">
        <button
          type="button"
          onClick={closeConnectionModal}
          className="w-full rounded-lg border border-[#cbd9ee] px-5 py-2.5 text-sm font-bold text-[#18345f] hover:bg-[#f3f7fe] sm:w-auto"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleBulkGiveConsent}
          disabled={isConsentLoading} // double click se bachao
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#1765d1] to-[#07377f] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <ShieldCheck size={16} />
          {isConsentLoading ? "Submitting..." : "Submit Consent"}
        </button>
      </div>
    </div>
  );
}