
"use client";

import { useState } from "react";
import { User, Mail, Building2, Save } from "lucide-react";
import Input from "../common/UI/Input";
import SelectDropdown from "../common/UI/SelectDropdown/Selectdrop";
import Button from "../common/UI/Button";


export default function Dashboard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const departments = [
    { label: "Administration", value: "admin" },
    { label: "Technical", value: "technical" },
    { label: "Finance", value: "finance" },
  ];

  return (
    <div className="max-w-2xl space-y-5 p-6">

      <Input
        label="Full Name"
        placeholder="Enter your name"
        // icon={User}
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="Enter email"
        // icon={Mail}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <SelectDropdown
        label="Department"
        placeholder="Select department"
        // icon={Building2}
        options={departments}
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <Button
        variant="primary"
        leftIcon={<Save size={17} />}
        onClick={() => console.log({ name, email, department })}
      >
        Save Details
      </Button>

      <Button variant="outline">
        Cancel
      </Button>

    </div>
  );
}
