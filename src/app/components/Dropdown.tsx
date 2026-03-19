import { DropdownProps } from "@/types/global.types";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useMemo, useRef, useState } from "react";

const Dropdown: React.FC<DropdownProps> = ({
  options,
  onChange,
  placeholder = "Seleccionar uno",
  rounded = "all",
  value,
  error,
  label,
}) => {
  const dropdownRef = useRef<HTMLSelectElement>(null);
  const [selectedOption, setSelectedOption] = useState<
    string | null | undefined | number
  >(value);

  useEffect(() => {
    setSelectedOption(value);
    if (dropdownRef.current && dropdownRef.current.value !== undefined) {
      dropdownRef.current.value = !value ? placeholder : value.toString();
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
      md: "rounded-md",
      left: "rounded-full sm:rounded-none sm:rounded-l-full",
      right: "rounded-full sm:rounded-none sm:rounded-r-full",
      none: "rounded-full sm:rounded-none",
    };
    return roundedAux[rounded];
  }, [rounded]);

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-grey-500 font-regular pb-1">{label}</label>
      )}
      <div className="relative w-full flex items-center font-regular">
        <select
          ref={dropdownRef}
          value={selectedOption || placeholder}
          onChange={handleOptionChange}
          className={`appearance-none bg-white px-4 py-2 pr-8 border border-grey-200 focus:outline-none w-full ${roundedClass} ${
            selectedOption ? "text-primary-500" : "text-grey"
          }`}
        >
          <option disabled>{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none w-6 h-6 absolute text-grey right-2" />
      </div>
      {!!error && <p className="text-xs mt-1 text-red-500">{error}</p>}
    </div>
  );
};

export default Dropdown;
