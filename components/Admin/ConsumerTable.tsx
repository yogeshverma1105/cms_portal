
"use client";

import { Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/common/UI/Button";

export interface Consumer {
  id: number;
  consumer_no: string;
  consumer_name: string;
  mobile: string;
  circle: string;
  division: string;
  status: string;
  submitted_at: string;
}

interface Props {
  consumers: Consumer[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ConsumerTable({ consumers, page, totalPages, onPageChange }: Props) {
  const statusStyle: Record<string, string> = {
    completed: "bg-green-50 text-green-700",
    pending: "bg-amber-50 text-amber-700",
    not_started: "bg-gray-100 text-gray-600",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e3eaf4] bg-white text-blue-900 shadow-sm">
      <div className="p-5">
        <h2 className="font-bold text-[#142b57]">Consumer Records</h2>
        <p className="text-xs text-[#71809b]">Consumer list based on selected filters</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-[#f4f7fc] text-xs uppercase text-[#71809b]">
            <tr>
              <th className="px-5 py-4">IVRS Number</th>
              <th className="px-5 py-4">Consumer Name</th>
              <th className="px-5 py-4">Mobile</th>
              <th className="px-5 py-4">Circle / Division</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Submitted Date</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#edf1f7]">
            {consumers.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-gray-500">No records found.</td></tr>
            ) : consumers.map((consumer) => (
              <tr key={consumer.id} className="hover:bg-[#f9fbff]">
                <td className="px-5 py-4 font-semibold">{consumer.consumer_no}</td>
                <td className="px-5 py-4">{consumer.consumer_name}</td>
                <td className="px-5 py-4">XXXXXX{consumer.mobile.slice(-4)}</td>
                <td className="px-5 py-4 capitalize">{consumer.circle} / {consumer.division}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[consumer.status]}`}>
                    {consumer.status.replaceAll("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-4">{consumer.submitted_at || "-"}</td>
                <td className="px-5 py-4">
                  <Button size="sm" variant="outline" onClick={() => alert(`Consumer: ${consumer.consumer_name}\nIVRS: ${consumer.consumer_no}\nStatus: ${consumer.status}`)} leftIcon={<Eye size={15} />}>View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end gap-2 border-t p-4">
        <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft size={16} /> Previous
        </Button>
        <span className="flex items-center px-2 text-xs text-gray-500">{page} / {totalPages}</span>
        <Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next <ChevronRight size={16} />
        </Button>
      </div>
    </section>
  );
}
