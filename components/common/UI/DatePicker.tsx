
"use client";

import { InputHTMLAttributes } from "react";
import { CalendarDays } from "lucide-react";

interface DatePickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

export default function DatePicker({
  label,
  error,
  className = "",
  id,
  required,
  ...props
}: DatePickerProps) {
  const inputId = id || props.name;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        <input
          id={inputId}
          type="date"
          required={required}
          className={`
            h-10.5 w-full rounded-lg border
            bg-white px-3 pr-2 text-sm
            text-gray-800 outline-none transition
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100
            disabled:cursor-not-allowed disabled:bg-gray-100
            ${error ? "border-red-500" : "border-gray-300"}
            ${className}
          `}
          {...props}
        />

      </div>

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
