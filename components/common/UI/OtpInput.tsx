"use client";
import React, { useState, useEffect, useRef } from "react";

interface OTPProps {
    onChangeOTP: (value: string) => void;
    resetTrigger?: boolean;
}

const OTP_LENGTH = 6;

const OTPInput: React.FC<OTPProps> = ({ onChangeOTP, resetTrigger }) => {
    const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    useEffect(() => {
        if (resetTrigger) {
            setOtp(new Array(OTP_LENGTH).fill(""));
            inputRefs.current[0]?.focus();
            onChangeOTP("");
        }
            // inputRefs.current[0]?.focus();

    }, [resetTrigger, onChangeOTP]);

    function handleInput(e: React.FormEvent<HTMLInputElement>, index: number) {
        const value = e.currentTarget.value;

        if (!/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        onChangeOTP(newOtp.join(""));

        if (index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    }

    function handleKeyDown(
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) {
        if (e.key === "Backspace") {
            e.preventDefault();

            const newOtp = [...otp];

            if (newOtp[index]) {
                newOtp[index] = "";
                setOtp(newOtp);
                onChangeOTP(newOtp.join(""));
            } else if (index > 0) {
                inputRefs.current[index - 1]?.focus();
                newOtp[index - 1] = "";
                setOtp(newOtp);
                onChangeOTP(newOtp.join(""));
            }
        }
    }

    return (
        <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((value, index) => (
                <input
                    key={index}
                    ref={(el) => void (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onFocus={(e) => {
                        setActiveIndex(index);
                        e.currentTarget.select();
                    }}
                    onBlur={() => setActiveIndex(null)}
                    className={`
                        w-10 h-10 text-lg font-bold text-center bg-white focus:bg-blue-100/60 focus:text-blue-900 focus:border-blue-500 focus:ring-1 border rounded-lg transition-all duration-200 selection:bg-transparent focus:outline-none 
                        ${
                            activeIndex === index
                                ? "border-blue-500"
                                : value
                                  ? "border-green-500"
                                  : "border-gray-300"
                        }
                    `}
                />
            ))}
        </div>
    );
};

export default OTPInput;
