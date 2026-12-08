
"use client";

import { Download, FileSpreadsheet } from "lucide-react";
import { useState } from "react";
import Button from "@/components/common/UI/Button";
import type { DashboardFilters } from "./AreaFilters";
import type { Consumer } from "./ConsumerTable";

interface Props {
  filters: DashboardFilters;
  consumers: Consumer[];
}

export default function MISReports({ filters, consumers }: Props) {
  const [downloading, setDownloading] = useState(false);

  const downloadCSV = () => {
    setDownloading(true);

    const headers = [
      "IVRS Number",
      "Consumer Name",
      "Mobile",
      "Circle",
      "Division",
      "Status",
      "Submitted Date",
    ];

    const rows = consumers.map((item) => [
      item.consumer_no,
      item.consumer_name,
      item.mobile,
      item.circle,
      item.division,
      item.status,
      item.submitted_at,
    ]);

    const escapeCSV = (value: string | number) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `CMS-MIS-${filters.circle}-${filters.from}-to-${filters.to}.csv`;
    link.click();

    URL.revokeObjectURL(url);
    setDownloading(false);
  };

  return (
    <section className="rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-green-700">
            <FileSpreadsheet size={24} />
          </div>
          <div>
            <h2 className="font-bold text-[#142b57]">MIS Reports</h2>
            <p className="text-sm text-[#71809b]">
              Download filtered consumer records in CSV format.
            </p>
          </div>
        </div>

        <Button
          onClick={downloadCSV}
          loading={downloading}
          disabled={downloading}
          leftIcon={<Download size={17} />}
        >
          Export CSV
        </Button>
      </div>
      <p className="mt-3 text-xs text-gray-500">
        Circle: {filters.circle} | Division: {filters.division} | Status: {filters.status}
      </p>
    </section>
  );
}
