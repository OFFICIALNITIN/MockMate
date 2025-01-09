"use client";

import React, { useState, useRef, KeyboardEvent, ClipboardEvent } from "react";
import { Input } from "@/components/ui/input";

interface OTPInputProps {
  length?: number;
  onComplete?: (otp: string) => void;
}

export function OTPInput({ length = 6, onComplete }: OTPInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (event.key === "Backspace") {
      if (index > 0 && !otp[index]) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pastedData = event.clipboardData
      .getData("text/plain")
      .slice(0, length);
    const pastedArray = pastedData
      .split("")
      .map((char) => char.replace(/\D/g, ""));

    setOtp((prevOtp) => {
      const newOtp = [...prevOtp];
      pastedArray.forEach((digit, index) => {
        if (index < length) {
          newOtp[index] = digit;
        }
      });
      return newOtp;
    });

    inputRefs.current[pastedArray.length - 1]?.focus();
  };

  React.useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      onComplete?.(otp.join(""));
    }
  }, [otp, onComplete]);

  return (
    <div className="flex gap-2">
      {otp.map((_, index) => (
        <Input
          key={index}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={otp[index]}
          onChange={(e) => handleChange(e.target, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          ref={(input) => (inputRefs.current[index] = input)}
          className="w-12 h-12 text-center text-2xl"
          aria-label={`Digit ${index + 1} of OTP`}
        />
      ))}
    </div>
  );
}
