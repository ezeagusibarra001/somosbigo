import Dropdown from "@/app/components/Dropdown";
import { countryCodes } from "@/constants/Components";
import { classNames } from "@/utils/app/className";
import { removeCountryCode } from "@/utils/app/string";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";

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
  prefixIcon?: React.ReactNode;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  isMoney?: boolean;
  label?: string;
  borderRadius?: string;
  phone?: boolean;
  dependencyPhone?: unknown[];
  onFocus?: () => void;
}

export default function Input({
  type = "text",
  value = "",
  onChange,
  name,
  placeholder,
  sufixIcon,
  prefixIcon,
  onKeyDown,
  onKeyUp,
  error,
  errorMessage,
  disabled = false,
  isMoney = false,
  label,
  borderRadius = "rounded-md",
  phone = false,
  dependencyPhone = [],
  onFocus,
  ...props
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

  useEffect(() => {
    if (phone && value) {
      const parsePhone = removeCountryCode(value.toString());
      if (parsePhone.countryCode) setCountryCode(parsePhone.countryCode);
      if (inputRef.current) {
        inputRef.current.value = parsePhone.phone;
      }
    }
  }, [phone, value, [...dependencyPhone]]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = value as string;
    }
  }, [value]);

  useEffect(() => {
    if (inputRef.current) {
      onChange(
        { target: inputRef.current } as ChangeEvent<HTMLInputElement>,
        countryCode
      );
    }
  }, [countryCode]);

  return (
    <div className="w-full">
      {label && <p className="pb-2 font-regular">{label}</p>}
      <div className="flex relative items-center gap-2">
        {phone && (
          <div className="w-1/2">
            <Dropdown
              value={countryCode}
              placeholder="Pais"
              onChange={(value) => setCountryCode(value)}
              rounded={`${borderRadius === "rounded-full" ? "all" : "md"}`}
              options={countryCodes.map((c) => ({
                label: `${c.name} ${c.code}`,
                value: c.code,
              }))}
            />
          </div>
        )}
        {isMoney && <div>AR$</div>}
        <div className="absolute left-2.5 w-5 h-5">{prefixIcon}</div>
        <input
          {...props}
          onFocus={onFocus}
          ref={inputRef}
          autoComplete="off"
          className={classNames(
            borderRadius,
            prefixIcon ? "indent-9" : "indent-2.5",
            "w-full bg-white focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background"
          )}
          name={name}
          onChange={handleChange}
          defaultValue={value}
          type={type}
          placeholder={placeholder}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          disabled={disabled}
          onWheel={() => {
            if (inputRef.current) {
              inputRef.current.blur();
            }
          }}
        />
        <div className="absolute right-2.5 w-5 h-5">{sufixIcon}</div>
      </div>
      {error && <p className="text-xs mt-1 text-red-500">{errorMessage}</p>}
    </div>
  );
}
