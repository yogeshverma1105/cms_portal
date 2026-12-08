import ConsentCard from "@/components/common/UI/Cards/ConsentCard";
import {
 
  ShieldCheck,
  Search as SearchIcon,
  Filter as FilterIcon,
  
} from "lucide-react";
export interface ConsentDetail {
  id: number;
  action: boolean;
  [key: string]: any;
}
type ConsentAnswer = "yes" | "no";
interface GiveConsentProps {
  consentDetails: ConsentDetail[];
  isConsentLoading: boolean;
  consentAnswers: Record<number, ConsentAnswer>;
  handleConsentAnswer: (
    id: number,
    value: ConsentAnswer
  ) => void;

  handleGiveConsent: () => void;
  closeConnectionModal: () => void;
}

export default function GiveConsent({
  consentDetails,
  isConsentLoading,
  handleConsentAnswer,
  handleGiveConsent,
  closeConnectionModal,
  consentAnswers
}: GiveConsentProps) {
  const activeConsents = consentDetails.filter(
    (consent) => consent.action
  );

  return (
    <div className="space-y-4">
      {/* Consent Instructions */}
      <div className="rounded-xl border border-[#dbe5f3] bg-[#f4f8ff] p-4">
        <h3 className="text-sm font-extrabold text-[#142b57]">
          Consent Information give
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-[#68758d]">
          Please review the following consent details and select
          whether you agree to share the information.
        </p>
      </div>

      {/* Loading / API Data */}
      {isConsentLoading ? (
        <div className="py-8 text-center text-sm text-[#64748b]">
          Loading consent details... 
        </div>
      ) : activeConsents.length > 0 ? (
        <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
          {activeConsents.map((consent, index) => (
            <ConsentCard
              key={consent.id}
              consent={consent}
              index={index + 1}
              selectedValue={consentAnswers[consent.id]}
              onChange={handleConsentAnswer}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#cbd9ee] p-6 text-center text-sm text-[#64748b]">
          No consent details available.
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col-reverse justify-end gap-2 border-t border-[#e2eaf5] pt-4 sm:flex-row">
        <button
          type="button"
          onClick={closeConnectionModal}
          className="rounded-lg border border-[#cbd9ee] px-5 py-2.5 text-sm font-bold text-[#18345f] hover:bg-[#f3f7fe]"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleGiveConsent}
          disabled={isConsentLoading || activeConsents.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1765d1] to-[#07377f] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShieldCheck size={16} />
          Submit Consent
        </button>
      </div>
    </div>
  );
}