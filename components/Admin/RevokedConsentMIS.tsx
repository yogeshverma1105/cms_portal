
"use client";

import { RotateCcw, Eye } from "lucide-react";
import React from "react";

interface RevokedConsumer {
  id: number;
  consumerNo: string;
  name: string;
  mobile: string;
  circle: string;
  division: string;
  submittedAt: string;
  revokedAt: string;
  reason: string;
}

const revokedConsumers: RevokedConsumer[] = [
  {
    id: 1,
    consumerNo: "1000123456",
    name: "Rahul Sharma",
    mobile: "XXXXXX3210",
    circle: "Jabalpur",
    division: "City",
    submittedAt: "2026-11-20 10:30 AM",
    revokedAt: "2026-11-22 11:15 AM",
    reason: "Consumer requested revocation",
  },
  {
    id: 2,
    consumerNo: "1000123461",
    name: "Neha Gupta",
    mobile: "XXXXXX3215",
    circle: "Rewa",
    division: "City",
    submittedAt: "2026-11-25 02:00 PM",
    revokedAt: "2026-11-27 03:30 PM",
    reason: "Consent withdrawn by consumer",
  },
];

export default function RevokedConsentMIS() {
  const [selected, setSelected] = React.useState<RevokedConsumer | null>(null);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#dce6f3] bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-[#e8eef6] p-4 sm:p-5">
        <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
          <RotateCcw size={20} />
        </div>

        <div>
          <h2 className="text-base font-extrabold text-[#142b57]">
            Revoked Consent MIS
          </h2>
          <p className="mt-1 text-xs text-[#78869d]">
            Consumer-wise revoked consent records and history
          </p>
        </div>

        <span className="ml-auto rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
          {revokedConsumers.length} Records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-237.5 text-left text-xs">
          <thead className="bg-[#f6f9fd] text-[#66758e]">
            <tr>
              {[
                "IVRS Number",
                "Consumer Name",
                "Mobile",
                "Circle / Division",
                "Consent Submitted",
                "Revoked Date",
                "Reason",
                "Action",
              ].map((heading) => (
                <th key={heading} className="px-4 py-3 font-bold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf1f7]">
            {revokedConsumers.map((consumer) => (
              <tr key={consumer.id} className="hover:bg-blue-50/40">
                <td className="px-4 py-3 font-semibold text-[#173b78]">
                  {consumer.consumerNo}
                </td>
                <td className="px-4 py-3 font-semibold text-[#263957]">
                  {consumer.name}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {consumer.mobile}
                </td>
                <td className="px-4 py-3 capitalize text-gray-600">
                  {consumer.circle} / {consumer.division}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {consumer.submittedAt}
                </td>
                <td className="px-4 py-3 text-red-600">
                  {consumer.revokedAt}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {consumer.reason}
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => setSelected(consumer)}
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-3 py-1.5 font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <Eye size={13} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {revokedConsumers.length === 0 && (
        <p className="p-6 text-center text-sm text-gray-500">
          No revoked consent records found.
        </p>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#142b57]">
                Revoked Consent Details
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-xl text-gray-500 hover:text-gray-900"
              >
                ×
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <p><strong>Consumer:</strong> {selected.name}</p>
              <p><strong>IVRS:</strong> {selected.consumerNo}</p>
              <p><strong>Mobile:</strong> {selected.mobile}</p>
              <p><strong>Circle:</strong> {selected.circle}</p>
              <p><strong>Consent Submitted:</strong> {selected.submittedAt}</p>
              <p><strong>Consent Revoked:</strong> {selected.revokedAt}</p>
              <p><strong>Reason:</strong> {selected.reason}</p>
            </div>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-lg bg-blue-700 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
