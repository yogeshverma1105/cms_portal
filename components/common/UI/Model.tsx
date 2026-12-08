"use client";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
export interface MainModelProps {
    open: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
     showCloseButton?: boolean;
}

const MainModel: React.FC<MainModelProps> = ({
    open,
    onClose,
    title,
    subtitle,
    icon,
    children,
    showCloseButton = true,
}) => {
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    if (!open) return null;

    return createPortal(
        <div className="fixed  inset-0 z-99999 flex items-center justify-center bg-black/40 backdrop-blur-md">
            <div className="w-fit mx-4 max-h-[90vh] max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
                <header
                    className="flex min-h-16 items-center bg-linear-to-r from-[#0866c6] to-[#082f70] justify-between rounded-t-2xl px-3 py-3 text-white sm:min-h-18 sm:px-5"
                    
                >
                    {/* Left */}
                    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                        {icon && (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:h-10 sm:w-10 md:h-11 md:w-11">
                                <span className="text-lg sm:text-xl">
                                    {icon}
                                </span>
                            </div>
                        )}

                        {/* <h2 className="line-clamp-2 text-sm font-semibold leading-5 sm:text-lg md:text-xl">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-xs text-white/80 sm:text-sm">
                                {subtitle}
                            </p>
                        )} */}

                        <div className="min-w-0">
                            {/* Title */}
                            <h2 className="line-clamp-2 text-sm font-semibold leading-5 sm:text-lg md:text-xl">
                                {title}
                            </h2>

                            {/* Optional Subtitle */}
                            {subtitle && (
                                <p className="mt-0.5 text-xs font-normal leading-4 text-white/80 sm:text-sm">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Close Button */}
                    {showCloseButton && (
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-all duration-200 hover:bg-white/25 hover:scale-105 active:scale-95 sm:h-10 sm:w-10 md:h-11 md:w-11"
                    >
                        <FiX className="text-lg sm:text-xl md:text-2xl" />
                    </button>
                    )}
                </header>

                <div className="max-h-[calc(80vh-72px)]  overflow-y-auto ">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};

export default MainModel;
