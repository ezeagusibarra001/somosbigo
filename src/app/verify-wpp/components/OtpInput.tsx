import { classNames } from "@/utils/app/className";
import React, { useState, useRef } from "react";

interface OtpInputProps {
  length: number;
  onChange: (otp: string) => void;
  error?: boolean;
}

export default function OtpInput({ length, onChange, error }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    if (/^[0-9]$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      onChange(newOtp.join(""));

      if (index < length - 1 && inputsRef.current[index + 1]) {
        inputsRef.current[index + 1]?.focus();
      }
    } else if (value === "") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: number
  ) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    if (/^[0-9]+$/.test(pastedData)) {
      const newOtp = [...otp];
      const otpArray = pastedData.slice(0, length).split(""); // Limita el tamaño al número de inputs
      otpArray.forEach((digit, i) => {
        newOtp[i] = digit;
      });
      setOtp(newOtp);
      onChange(newOtp.join(""));

      // Mover el foco al último input lleno
      const lastFilledInput = Math.min(otpArray.length - 1, length - 1);
      inputsRef.current[lastFilledInput]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex gap-2 md:gap-4 mx-auto">
        {otp.map((value, index) => (
          <input
            data-testid={`otp-input-${index}`}
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={(e) => handlePaste(e, index)}
            className={classNames(
              error ? "border-red-500" : "border-background-stroke",
              "w-10 h-10 md:w-12 md:h-12 text-center border rounded-lg focus:outline-none focus:border-primary-500"
            )}
          />
        ))}
      </div>
      {error && (
        <p className="text-red-500 text-sm font-regular mt-1 text-left">
          Código de verificación erróneo
        </p>
      )}
    </div>
  );
}
