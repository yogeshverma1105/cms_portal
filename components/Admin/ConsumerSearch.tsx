
"use client";

import { Search, X } from "lucide-react";
import Input from "@/components/common/UI/Input";
import Button from "@/components/common/UI/Button";

interface Props {
  value: string;
  onSearch: (value: string) => void;
}

export default function ConsumerSearch({ value, onSearch }: Props) {
  return (
    <section className="rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm">
      <h2 className="font-bold text-[#142b57]">Search Consumer</h2>
      <p className="mb-4 text-sm text-[#71809b]">Search by IVRS, mobile number or consumer name</p>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex-1">
          <Input
            label="Consumer Details"
            placeholder="Enter IVRS, mobile number or name"
            value={value}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 h-10 md:h-11">
          <Button onClick={() => onSearch(value.trim())} leftIcon={<Search size={16} />}>Search</Button>
          <Button variant="outline" onClick={() => onSearch("")}><X size={17} /></Button>
        </div>
      </div>
    </section>
  );
}
