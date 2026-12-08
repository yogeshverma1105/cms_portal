

"use client";

import React from "react";

export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface RadioButtonProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  direction?: "horizontal" | "vertical";
  disabled?: boolean;
  error?: string;
  required?: boolean;
  className?: string;
}

export default function RadioButton({
  name,
  label,
  options,
  value,
  onChange,
  direction = "horizontal",
  disabled = false,
  error,
  required = false,
  className = "",
}: RadioButtonProps) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`flex ${
          direction === "vertical"
            ? "flex-col gap-3"
            : "flex-row flex-wrap gap-5"
        }`}
      >
        {options.map((option) => {
          const isChecked = value === option.value;
          const isDisabled = disabled || !!option.disabled;

          return (
            <label
              key={option.value}
              className={`inline-flex items-center gap-2 cursor-pointer select-none ${
                isDisabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isChecked}
                disabled={isDisabled}
                onChange={() => onChange(option.value)}
                className="sr-only peer"
              />

              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                  ${
                    isChecked
                      ? "border-blue-600"
                      : "border-gray-400"
                  }
                  ${!isDisabled ? "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-300" : ""}
                `}
              >
                {isChecked && (
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                )}
              </span>

              <span className="text-sm text-gray-700">
                {option.label}
              </span>
            </label>
          );
        })}
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
