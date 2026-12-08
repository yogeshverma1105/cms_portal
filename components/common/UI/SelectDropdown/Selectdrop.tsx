"use client";
import React, { useState, useRef, useEffect } from "react";
import {
    FiHash,
    FiBriefcase,
    FiUser,
    FiGlobe,
    FiMapPin,
    FiHome,
    FiFileText,
    FiCreditCard,
    FiZap,
    FiTruck,
    FiTrendingUp,
    FiCheckCircle,
    FiAlertCircle,
    FiXCircle,
    FiMap,
} from "react-icons/fi";
import { Check, ChevronDown } from "lucide-react";

interface SelectProps {
    id?: string;
    name?: string;
    value?: string | number;
    onChange?: (e: any) => void;
    onBlur?: () => void;
    disabled?: boolean;
    success?: boolean;
    error?: string;
    label?: string;
    required?: boolean;
    placeholder?: string;
    options: {
        label?: string;
        value?: string | number;
        id?: number;
        name?: string;
        designation?: string;
    }[];
}

export default function SelectDropdown({
    value,
    onChange,
    onBlur,
    disabled = false,
    success = false,
    error = "",
    label = "",
    placeholder = "Select option",
    required = false,
    options = [],
}: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const hasValue = value !== "" && value !== undefined && value !== null;

    /* ICON DETECTOR */
    const detectIcon = () => {
        const t = label.toLowerCase();
        if (t.includes("samagra")) return <FiHash />;
        if (t.includes("category")) return <FiBriefcase />;
        if (t.includes("relation") || t.includes("designation"))
            return <FiUser />;
        if (t.includes("connection")) return <FiGlobe />;
        if (t.includes("district") || t.includes("circle")) return <FiMapPin />;
        if (
            t.includes("region") ||
            t.includes("division") ||
            t.includes("state")
        )
            return <FiGlobe />;
        if (t.includes("dc") || t.includes("distribution")) return <FiTruck />;
        if (t.includes("distance") || t.includes("pole"))
            return <FiTrendingUp />;
        if (t.includes("premise")) return <FiHome />;
        if (t.includes("gst")) return <FiCreditCard />;
        if (t.includes("document")) return <FiFileText />;
        if (t.includes("area")) return <FiMap />;

        if (t.includes("connected") || t.includes("kw")) return <FiZap />;
        return null;
    };

    const leftIcon = detectIcon();

    const selectedOption = options.find(
        (o) => o.value === value || o.id === value
    );

    /* OUTSIDE CLICK */
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
                setIsFocused(false);
                onBlur?.();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [onBlur]);

    // ---------- UI helpers ----------
    const isFloated = hasValue || isFocused;

    const showClear = hasValue && !disabled;
    const showSuccessIcon = success && !error && hasValue;
    const showErrorIcon = !!error;

    const getBorderColor = () => {
        if (error) return `border-red-500 ${isFocused ? "ring-1 ring-red-200" : ""}`;
        if (isFocused) return "border-blue-500 ring-1 ring-blue-200";
        if (hasValue) return "border-green-500";
        return "border-gray-400";
    };

    const getLabelColor = () => {
        if (error) return "text-red-500";
        if (isFocused) return "text-blue-600";
        if (hasValue) return "text-green-600";
        return "text-gray-600";
    };

    // right padding: chevron + (clear) + (success / error icon) ki ginti ke hisab se
    const iconCount =
        1 +
        (showClear ? 1 : 0) +
        (showSuccessIcon ? 1 : 0) +
        (showErrorIcon ? 1 : 0);
    const rightPadding = ["pr-9 md:pr-10", "pr-14 md:pr-15", "pr-20 md:pr-21"][
        iconCount - 1
    ];

    // left padding: icon box (40px / 48px) + gap
    const leftPadding = leftIcon ? "pl-10 md:pl-13" : "pl-3";

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {/* FIELD WRAPPER (icons/label isi ke respect me center hote hain) */}
            <div className="relative w-full">
                {/* LEFT ICON + DIVIDER */}
                {leftIcon && (
                    <div className="absolute inset-y-0 left-0 w-8 md:w-10 z-30 flex items-center justify-center text-gray-500">
                        {/* svg ka size force */}
                        <span className="flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4 md:[&_svg]:w-5 md:[&_svg]:h-5 [&_svg]:shrink-0">
                            {leftIcon}
                        </span>

                        {/* DIVIDER */}
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 h-6 md:h-8 w-px bg-gray-400" />
                    </div>
                )}

                {/* FLOATING LABEL */}
                {label && (
                    <label
                        className={`
                            absolute px-1 z-30 pointer-events-none
                            transition-all duration-200
                            -translate-y-1/2
                            ${success ? "bg-green-50" : "bg-white"}
                            ${leftIcon ? "left-9 md:left-[50px]" : "left-2 md:left-2.5"}
                            ${getLabelColor()}
                            ${
                                isFloated
                                    ? "top-0 text-xs font-medium md:text-sm"
                                    : "top-1/2 text-xs md:text-base"
                            }
                        `}
                    >
                        {label}{" "}
                        {required && <span className="text-red-500">*</span>}
                    </label>
                )}

                {/* INPUT BOX */}
                <div
                    tabIndex={0}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`
                        relative w-full rounded-md border
                        h-[38px] md:h-11
                        flex items-center justify-between transition-all outline-none
                        ${leftPadding} ${rightPadding}
                        ${success ? "bg-green-50" : "bg-white"}
                        ${getBorderColor()}
                        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                    `}
                >
                    <span
                        className={`truncate ${
                            hasValue
                                ? "text-sm md:text-base text-gray-800"
                                : isFocused
                                  ? "text-xs md:text-sm italic text-gray-400"
                                  : "text-sm md:text-base text-transparent"
                        }`}
                    >
                        {hasValue
                            ? (selectedOption?.label ??
                              selectedOption?.name ??
                              selectedOption?.designation)
                            : placeholder}
                    </span>

                    {/* RIGHT ICONS (box ke andar, taaki click pehle jaisa bubble ho) */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pr-2.5 md:pr-3 flex items-center gap-1.5 md:gap-2">
                        {showClear && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange?.({ target: { value: "" } });
                                }}
                                aria-label="Clear selection"
                            >
                                <FiXCircle className="w-4 h-4 text-gray-400 hover:text-red-500" />
                            </button>
                        )}

                        {showSuccessIcon && (
                            <FiCheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-500" />
                        )}

                        {showErrorIcon && (
                            <FiAlertCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-500" />
                        )}

                        <ChevronDown
                            className={`h-4 w-4 text-gray-400 transition-transform ${
                                isOpen ? "rotate-180" : ""
                            }`}
                        />
                    </div>
                </div>
            </div>

            {/* DROPDOWN */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-1 p-0.5 bg-white border border-gray-300 rounded-md shadow-lg max-h-56 overflow-y-auto">
                    {options.map((opt, index) => {
                        const optValue = opt.value ?? opt.id;
                        const isSelected = value === optValue;

                        return (
                            <div
                                key={optValue ?? index}
                                onClick={() => {
                                    onChange?.({
                                        target: { value: optValue },
                                    });
                                    setIsOpen(false);
                                    setIsFocused(false);
                                }}
                                className={`
                                    px-3 py-1.5 md:px-4
                                    text-sm md:text-base
                                    cursor-pointer flex items-center justify-between
                                    border-b border-gray-200 last:border-b-0
                                    ${
                                        isSelected
                                            ? "bg-blue-50 text-blue-700 font-medium"
                                            : "hover:bg-gray-100"
                                    }
                                `}
                            >
                                <span>
                                    {opt.label ?? opt.name ?? opt.designation}
                                </span>
                                {isSelected && (
                                    <Check className="h-4 w-4 text-blue-600" />
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ERROR MESSAGE (jagah hamesha reserved, layout jump nahi hoga) */}
            <p className="mt-1 md:mt-1.5 min-h-4 text-[11px] md:text-xs text-red-600 flex items-center gap-1">
                {error && (
                    <>
                        <FiAlertCircle className="h-3 w-3 md:h-3.5 md:w-3.5 shrink-0" />
                        {error}
                    </>
                )}
            </p>
        </div>
    );
}