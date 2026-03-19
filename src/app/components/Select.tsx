import { ChevronDownIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useMemo, useRef, useState } from "react";

interface SelectProps {
  options: { label: string; value: string }[];
  onChange: (value: string | null) => void;
  placeholder?: string;
  rounded?: "all" | "left" | "right" | "none";
  value: string | null;
  isSearch?: boolean;
}

export default function Select({
  options,
  onChange,
  placeholder = "Seleccionar uno",
  rounded = "all",
  value,
}: SelectProps) {
  const dropdownRef = useRef<HTMLSelectElement>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(value);

  useEffect(() => {
    setSelectedOption(value);
    if (dropdownRef.current && dropdownRef.current.value !== undefined) {
      dropdownRef.current.value = !value ? placeholder : value;
    }
  }, [value]);

  const handleOptionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setSelectedOption(value);
    onChange(value);
  };

  const roundedClass = useMemo(() => {
    const roundedAux = {
      all: "rounded-full",
      left: "rounded-full sm:rounded-none sm:rounded-l-full",
      right: "rounded-full sm:rounded-none sm:rounded-r-full",
      none: "rounded-full sm:rounded-none",
    };
    return roundedAux[rounded];
  }, [rounded]);

  return (
    <div className="relative w-full flex items-center">
      <select
        ref={dropdownRef}
        value={selectedOption || undefined}
        onChange={handleOptionChange}
        className={`appearance-none bg-white px-4 py-2 pr-8 border border-grey-200 focus:outline-none w-full ${roundedClass} ${
          selectedOption ? "text-primary-500" : "text-grey"
        }`}
      >
        <option selected disabled>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none w-6 h-6 absolute text-grey right-2" />
    </div>
  );
}
