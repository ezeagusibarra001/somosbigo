import React, { useCallback, useState } from "react";

interface OptionSwitchProp {
  label: string;
  value: string;
}

interface SwitchProps {
  options: OptionSwitchProp[];
  onChange: (values: string[]) => void;
  activeValues?: string[];
}

export default function SwitchMultiple({
  options,
  onChange,
  activeValues = [],
}: SwitchProps) {
  const [values, setValues] = useState<string[]>(activeValues);

  const toggleValue = (value: string) => {
    const updatedValues = values.includes(value)
      ? values.filter((v) => v !== value)
      : [...values, value];
    setValues(updatedValues);
    onChange(updatedValues);
  };

  const isActive = useCallback(
    (valueToCompare: string) => {
      return values.includes(valueToCompare)
        ? "text-white border-primary-500 bg-primary-500"
        : "text-grey-400 border-background-stroke";
    },
    [values]
  );

  return (
    <div className="w-full flex justify-evenly">
      {options.map((option) => (
        <div
          key={option.value}
          onClick={() => toggleValue(option.value)}
          style={{
            width: `${100 / options.length - 5}%`,
          }}
          className={`text-center py-2 cursor-pointer rounded-md border ${isActive(
            option.value
          )}`}
        >
          {option.label}
        </div>
      ))}
    </div>
  );
}
