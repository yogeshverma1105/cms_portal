import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  History,
} from "lucide-react";
import { ConsumerConsentHistoryData } from "@/components/services/getConsumerConsentHistory";

interface HistoryConsentProps {
  consumerConsentHistoryDetails: ConsumerConsentHistoryData | null;
  isConsentLoading: boolean;
}

export default function HistoryConsent({
  consumerConsentHistoryDetails,
  isConsentLoading,
}: HistoryConsentProps) {
  const history = consumerConsentHistoryDetails?.history || [];

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isConsentLoading) {
    return (
      <div className="py-10 text-center text-sm text-gray-500">
        Loading consent history...
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Consent Information */}
      <div className="rounded-xl border border-[#dbe5f3] bg-white p-4">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#142b57]">
          <History size={17} />
          Consent History
        </h3>

        <p className="mt-2 text-xs text-[#68758d]">
          Previous consent records for IVRS number{" "}
          <span className="font-bold text-[#142b57]">
            {consumerConsentHistoryDetails?.consumer_ivrs_no}
          </span>
        </p>

        <p className="mt-2 text-xs font-bold text-[#1765d1]">
          Total Records: {consumerConsentHistoryDetails?.total_records || 0}
        </p>
      </div>

      {/* Empty State */}
      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 py-10 text-center">
          <History className="mx-auto mb-2 text-gray-400" size={30} />
          <p className="text-sm font-semibold text-gray-600">
            No consent history found
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-[#142b57]">
            Previous Consent Records
          </h3>

          {/* Timeline */}
          <div className="relative space-y-5 border-l-2 border-[#cbdcf5] pl-5">

            {history.map((item) => (
              <div key={item.id} className="relative">

                {/* Timeline Dot */}
                <span
                  className={`absolute -left-6.75 top-1 h-3 w-3 rounded-full ring-4 ${
                    item.new_status
                      ? "bg-green-500 ring-green-100"
                      : "bg-red-500 ring-red-100"
                  }`}
                />

                {/* Consent Card */}
                <div className="rounded-xl border border-[#e2eaf5] bg-white p-4 shadow-sm">

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#142b57]">
                        {item.consent_heading}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-xs text-[#68758d]">
                        <Clock size={12} />
                        {formatDate(item.changed_at)}
                      </p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                        item.new_status
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.new_status ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <XCircle size={13} />
                      )}

                      {item.new_status ? "Agreed" : "Rejected"}
                    </span>
                  </div>

                  <div className="mt-3 border-t border-gray-100 pt-3">
                    <p className="text-xs text-gray-500">
                      Previous Status
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#142b57]">
                      {item.previous_status === null
                        ? "Initial Consent"
                        : item.previous_status
                          ? "Agreed"
                          : "Rejected"}
                    </p>

                    <p className="mt-3 text-xs text-gray-500">
                      New Status
                    </p>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        item.new_status
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.new_status ? "Agreed" : "Rejected"}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
}