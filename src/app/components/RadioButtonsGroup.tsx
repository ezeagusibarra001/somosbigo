import React, { ChangeEvent, useState } from "react";
import Input from "./Input";

interface RadioOption {
  label: string;
  value: string;
  needMoreInfo?: boolean;
}

interface RadioButtonsGroupProps {
  name: string;
  options: RadioOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  gap?: string;
  fontSize?: string;
}

export default function RadioButtonsGroup({
  name,
  options,
  selectedValue,
  onChange,
  gap,
  fontSize,
}: RadioButtonsGroupProps) {
  const [extraInfo, setExtraInfo] = useState("");

  const handleRadioChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedOption = options.find(
      (option) => option.value === event.target.value
    );

    if (selectedOption?.needMoreInfo) {
      // Si la opción necesita más información, sólo actualizamos el valor
      onChange(`${selectedOption.label}: ${extraInfo}`);
    } else {
      onChange(event.target.value); // Solo cambiamos el valor
    }
  };

  const handleExtraInfoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newInfo = event.target.value;
    setExtraInfo(newInfo);

    // Si ya está seleccionada la opción con needMoreInfo, concatenamos el texto
    const selectedOption = options.find((option) =>
      selectedValue.startsWith(option.label)
    );

    if (selectedOption && selectedOption.needMoreInfo) {
      onChange(`${selectedOption.label}: ${newInfo}`);
    }
  };

  return (
    <div className={`flex flex-col ${gap}`}>
      {options.map((option) => (
        <div key={option.value}>
          <div className="flex items-center mb-2">
            <input
              key={
                selectedValue === option.value ? option.value : "not-checked"
              }
              id={`${name}-${option.value}`}
              type="radio"
              name={name}
              value={option.value}
              checked={
                selectedValue === option.value ||
                selectedValue.startsWith(option.label)
              }
              onChange={handleRadioChange}
              className="form-radio h-5 w-5 rounded-full accent-primary-500"
            />
            <label
              htmlFor={`${name}-${option.value}`}
              className={`ml-2 text-grey-500 font-regular
            ${fontSize || "text-xs"}
            `}
            >
              {option.label}
            </label>
          </div>
          {option.needMoreInfo && selectedValue.startsWith(option.label) && (
            <Input
              type="text"
              value={extraInfo}
              onChange={handleExtraInfoChange}
              placeholder="Ayudanos a mejorar"
            />
          )}
        </div>
      ))}
    </div>
  );
}
