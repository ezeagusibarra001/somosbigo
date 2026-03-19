import { classNames } from "@/utils/app/className";
import React, { useCallback, useMemo, useState } from "react";

interface OptionSwitchProp {
  label: string;
  value?: string | boolean | null | string[];
}

interface SwitchProps {
  options: OptionSwitchProp[];
  onChange: (value?: string | boolean | null | string[]) => void;
  activeValue?: string | boolean | string[];
  error?: string;
}

export default function Switch({
  options,
  onChange,
  activeValue,
  error,
}: SwitchProps) {
  const isActive = (valueToCompare?: string | boolean | null | string[]) => {
    if (activeValue === valueToCompare) {
      return "text-white border-primary-500 bg-primary-500";
    } else {
      return "text-grey-400 border-background-stroke";
    }
  };
  return (
    <div>
      <div className="w-full flex justify-center items-center">
        {options.map((option, index) => (
          <div
            key={index}
            onClick={() => {
              onChange(option.value);
            }}
            style={{
              width: `${100 / options.length - 5}%`,
            }}
            className={classNames(
              "text-center py-2 cursor-pointer flex items-center justify-center border",
              isActive(option.value),
              index === 0 ? "rounded-l-md" : "",
              index === options.length - 1 ? "rounded-r-md" : ""
            )}
          >
            {option.label}
          </div>
        ))}
      </div>
      {!!error && <p className="text-xs mt-1 text-red-500">{error}</p>}
    </div>
  );
}
