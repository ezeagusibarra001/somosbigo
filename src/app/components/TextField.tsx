import React, { ChangeEvent, useRef, useState } from "react";
import Select from "@/app/components/Select";

interface InputProps {
  type?: "text" | "password" | "number" | "email";
  value?: string | number;
  onChange: (
    event: ChangeEvent<HTMLInputElement>,
    country?: string | null
  ) => void;
  name?: string;
  placeholder?: string;
  sufixIcon?: React.ReactNode;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  isMoney?: boolean;
  label?: string;
  borderRadius?: string;
  phone?: boolean;
}
const countryCodes = [
  { code: "+54", name: "ARG" },
  { code: "+58", name: "VEN" },
  { code: "+52", name: "MEX" },
  { code: "+598", name: "URU" },
];

export default function TextField({
  type = "text",
  value,
  onChange,
  name,
  placeholder,
  sufixIcon,
  onKeyDown,
  error,
  errorMessage,
  disabled = false,
  isMoney = false,
  label,
  borderRadius = "rounded-full",
  phone = false,
}: InputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (type === "number" && e.target.value.startsWith("-")) {
      // Prevent negative values for number inputs
      return;
    }
    onChange(e, countryCode);
  };

  return (
    <div>
      {label && <p className="pb-2 font-regular">{label}</p>}
      <div className="flex relative items-center gap-2">
        {phone && (
          <div className="w-1/2">
            <Select
              value={countryCode}
              placeholder="Pais"
              onChange={(value) => setCountryCode(value)}
              options={countryCodes.map((c) => ({
                label: `${c.name} ${c.code}`,
                value: c.code,
              }))}
            />
          </div>
        )}
        {isMoney && <div>AR$</div>}
        <input
          ref={inputRef}
          autoComplete="off"
          className={`w-full bg-white ${borderRadius} indent-2.5 focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background`}
          name={name}
          onChange={handleChange}
          value={value}
          type={type}
          placeholder={placeholder}
          onKeyDown={onKeyDown}
          disabled={disabled}
          onWheel={() => {
            if (inputRef.current) {
              inputRef.current.blur();
            }
          }}
        />
        <div className="absolute right-2.5 w-6 h-6">{sufixIcon}</div>
      </div>
      {error && <p className="text-xs mt-1 text-red-500">{errorMessage}</p>}
    </div>
  );
}
