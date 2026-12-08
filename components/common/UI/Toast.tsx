
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Info,
  AlertTriangle,
  XCircle,
  X,
} from "lucide-react";

export type ToastType = "success" | "info" | "warning" | "error";

interface ToastProps {
  type?: ToastType;
  message: string;
  description?: string;
  onClose?: () => void;
  duration?: number;
}

const toastStyles = {
  success: {
    icon: Check,
    iconBg: "bg-green-600",
    progress: "bg-green-500",
    border: "border-green-100",
  },
  info: {
    icon: Info,
    iconBg: "bg-blue-600",
    progress: "bg-blue-500",
    border: "border-blue-100",
  },
  warning: {
    icon: AlertTriangle,
    iconBg: "bg-amber-500",
    progress: "bg-amber-500",
    border: "border-amber-100",
  },
  error: {
    icon: XCircle,
    iconBg: "bg-red-600",
    progress: "bg-red-500",
    border: "border-red-100",
  },
};

export default function Toast({
  type = "success",
  message,
  description,
  onClose,
  duration = 3000,
}: ToastProps) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  const onCloseRef = useRef(onClose);

  const style = toastStyles[type];
  const Icon = style.icon;

  // Latest callback ko ref mein rakho.
  // Isse parent re-render par Toast timer restart nahi hoga.
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Toast timer
  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, duration);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      onCloseRef.current?.();
    }, duration + 300);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [duration]);

  const handleClose = () => {
    if (exiting) return;

    setExiting(true);

    window.setTimeout(() => {
      setVisible(false);
      onCloseRef.current?.();
    }, 300);
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes toast-slide-down {
          from {
            opacity: 0;
            transform: translate(-50%, -25px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        @keyframes toast-slide-up {
          from {
            opacity: 1;
            transform: translate(-50%, 0);
          }
          to {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
        }

        @keyframes toast-progress {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }
      `}</style>

      <div
        role={type === "error" ? "alert" : "status"}
        aria-live={type === "error" ? "assertive" : "polite"}
        className={`
          fixed left-1/2 top-5 z-[9999]
          flex min-h-[76px] w-[calc(100%-32px)]
          max-w-[510px] items-center gap-3
          overflow-hidden rounded-lg border
          ${style.border}
          bg-white px-4 py-3
          shadow-[0_8px_30px_rgba(0,0,0,0.12)]
          ${exiting ? "pointer-events-none" : ""}
        `}
        style={{
          animation: exiting
            ? "toast-slide-up 300ms ease-in forwards"
            : "toast-slide-down 450ms cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        {/* Status Icon */}
        <div
          className={`
            flex h-7 w-7 shrink-0 items-center
            justify-center rounded-full
            text-white shadow-sm
            ${style.iconBg}
          `}
        >
          <Icon size={19} strokeWidth={3} />
        </div>

        {/* Message */}
        <div className="min-w-0 flex-1">
          <p className="text-base font-medium leading-6 text-[#777777] sm:text-sm">
            {message}
          </p>

          {description && (
            <p className="mt-0.5 text-xs leading-5 text-gray-500">
              {description}
            </p>
          )}
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close notification"
          className="
            absolute right-2 top-2
            flex h-6 w-6 items-center justify-center
            rounded-full text-gray-400
            transition-all duration-200
            hover:bg-gray-100 hover:text-gray-700
          "
        >
          <X size={18} strokeWidth={2.5} />
        </button>

        {/* Bottom Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[5px] w-full bg-gray-100">
          <div
            className={`h-full origin-left ${style.progress}`}
            style={{
              animation: `toast-progress ${duration}ms linear forwards`,
            }}
          />
        </div>
      </div>
    </>
  );
}
