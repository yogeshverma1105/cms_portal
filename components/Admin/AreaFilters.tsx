"use client";

import { useEffect, useState } from "react";
import { Filter, RotateCcw } from "lucide-react";
import Button from "@/components/common/UI/Button";
import SelectDropdown from "@/components/common/UI/SelectDropdown/Selectdrop";
import DatePicker from "../common/UI/DatePicker";

export interface DashboardFilters {
  circle: string;
  division: string;
  status: string;
  from: string;
  to: string;
}

interface Props {
  filters: DashboardFilters;
  onApply: (filters: DashboardFilters) => void;
}

export default function AreaFilters({ filters, onApply }: Props) {
  const [form, setForm] = useState(filters);

  useEffect(() => {
    setForm(filters);
  }, [filters]);

  const update = (key: keyof DashboardFilters, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    const defaults = {
      circle: "jabalpur",
      division: "all",
      status: "all",
      from: "2026-11-01",
      to: "2026-12-02",
    };
    setForm(defaults);
    onApply(defaults);
  };

  const apply = () => {
    if (form.from > form.to) {
      alert("From Date cannot be after To Date.");
      return;
    }
    onApply(form);
  };

  return (
    <section className="rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Filter className="text-blue-600" size={20} />
        <div>
          <h2 className="font-bold text-[#142b57]">Filter Consumer Data</h2>
          <p className="text-xs text-[#71809b]">
            Choose area, status and date range
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SelectDropdown
          label="Circle"
          value={form.circle}
          options={[
            { label: "All Circles", value: "all" },
            { label: "Jabalpur", value: "jabalpur" },
            { label: "Sagar", value: "sagar" },
            { label: "Rewa", value: "rewa" },
          ]}
          onChange={(e) => update("circle", e.target.value)}
        />

        <SelectDropdown
          label="Division"
          value={form.division}
          options={[
            { label: "All Divisions", value: "all" },
            { label: "Jabalpur City", value: "city" },
            { label: "Jabalpur Rural", value: "rural" },
          ]}
          onChange={(e) => update("division", e.target.value)}
        />

        <SelectDropdown
          label="Consent Status"
          value={form.status}
          options={[
            { label: "All Status", value: "all" },
            { label: "Completed", value: "completed" },
            { label: "Pending", value: "pending" },
            { label: "Not Started", value: "not_started" },
          ]}
          onChange={(e) => update("status", e.target.value)}
        />

        <DatePicker
          label="From Date"
          value={form.from}
          max={form.to || undefined}
          onChange={(e) => update("from", e.target.value)}
        />

        <DatePicker
          label="To Date"
          value={form.to}
          min={form.from || undefined}
          onChange={(e) => update("to", e.target.value)}
        />
      </div>

      <div className="mt-5 flex gap-3">
        <Button onClick={apply} leftIcon={<Filter size={16} />}>
          Apply Filters
        </Button>
        <Button
          variant="outline"
          onClick={reset}
          leftIcon={<RotateCcw size={16} />}
        >
          Reset
        </Button>
      </div>
    </section>
  );
}
