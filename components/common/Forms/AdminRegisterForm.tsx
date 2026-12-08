
"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  Hash,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import Input from "../UI/Input";
import Button from "../UI/Button";
import SelectDropdown from "../UI/SelectDropdown/Selectdrop";

interface AdminRegisterFormProps {
  onSubmit: (data: {
    mobile: string;
    email: string;
    employee_id: string;
    employee_name: string;
    password: string;
    designation_type: string;
    role: string;
  }) => void;
  onLogin: () => void;
}

export default function AdminRegisterForm({
  onSubmit,
  onLogin,
}: AdminRegisterFormProps) {
  const [formData, setFormData] = useState({
    mobile: "",
    email: "",
    employee_id: "",
    employee_name: "",
    password: "",
    confirmPassword: "",
    designation_type: "",
    role: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const designationOptions = [
    { label: "Employee", value: "employee" },
    { label: "Officer", value: "officer" },
    { label: "Manager", value: "manager" },
  ];

  const roleOptions = [
    { label: "Admin", value: "admin" },
    { label: "Super Admin", value: "super_admin" },
    { label: "Viewer", value: "viewer" },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!formData.employee_id.trim() || !formData.employee_name.trim()) {
      setError("Please enter Employee ID and Employee Name.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (!formData.designation_type || !formData.role) {
      setError("Please select Designation Type and Role.");
      return;
    }

    onSubmit({
      mobile: formData.mobile,
      email: formData.email,
      employee_id: formData.employee_id,
      employee_name: formData.employee_name,
      password: formData.password,
      designation_type: formData.designation_type,
      role: formData.role,
    });
  };

  return (
    <div className="w-full bg-white p-4 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4 text-blue-900">

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Mobile Number */}
          <Input
            id="register-mobile"
            name="mobile"
            label="Mobile Number"
            type="tel"
            placeholder="Enter mobile number"
            icon={<Phone size={18} />}
            value={formData.mobile}
            onChange={(e) =>
              handleChange(
                "mobile",
                e.target.value.replace(/\D/g, "").slice(0, 10)
              )
            }
            required
          />

          {/* Email */}
          <Input
            id="register-email"
            name="email"
            label="Email"
            type="email"
            placeholder="Enter email address"
            icon={<Mail size={18} />}
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            required
          />

          {/* Employee ID */}
          <Input
            id="employee-id"
            name="employee_id"
            label="Employee ID"
            placeholder="Enter employee ID"
            icon={<Hash size={18} />}
            value={formData.employee_id}
            onChange={(e) => handleChange("employee_id", e.target.value)}
            required
          />

          {/* Employee Name */}
          <Input
            id="employee-name"
            name="employee_name"
            label="Employee Name"
            placeholder="Enter employee name"
            icon={<UserRound size={18} />}
            value={formData.employee_name}
            onChange={(e) => handleChange("employee_name", e.target.value)}
            required
          />

          {/* Password */}
          <div className="relative">
            <Input
              id="register-password"
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              icon={<LockKeyhole size={18} />}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-9.5 text-gray-500 hover:text-blue-700"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Input
              id="confirm-password"
              name="confirmPassword"
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              icon={<LockKeyhole size={18} />}
              value={formData.confirmPassword}
              onChange={(e) =>
                handleChange("confirmPassword", e.target.value)
              }
              required
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-9.5 text-gray-500 hover:text-blue-700"
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {/* Designation Type */}
          <SelectDropdown
            id="designation-type"
            name="designation_type"
            label="Designation Type"
            placeholder="Select Designation Type"
            options={designationOptions}
            value={formData.designation_type}
            onChange={(e) =>
              handleChange("designation_type", e.target.value)
            }
            required
          />

          {/* Role */}
          <SelectDropdown
            id="admin-role"
            label="Role"
            name="role"
            placeholder="Select Role"
            options={roleOptions}
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            required
          />
        </div>

        {/* Error Message */}
        {error && (
          <p className="rounded-lg bg-red-50 p-2 text-center text-xs font-medium text-red-600">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          leftIcon={<ShieldCheck size={18} />}
          className="h-11 rounded-xl font-bold"
        >
          Create Admin Account
        </Button>

        {/* Login */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          <span className="text-sm text-gray-500">
            Already have an account?
          </span>

          <button
            type="button"
            onClick={onLogin}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#153477] hover:text-blue-700 hover:underline"
          >
            <ArrowLeft size={15} />
            Login
          </button>
        </div>

      </form>
    </div>
  );
}
