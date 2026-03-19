import { ComboboxInput } from "@reach/combobox";
import React, { useState } from "react";

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
  placeholder?: React.ReactNode;
}

export default function SearchInput({
  value,
  onChange,
  disabled,
  placeholder,
}: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <div className="relative w-full">
      <ComboboxInput
        data-testid="search-input"
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
        className="w-full rounded-md indent-2.5 border border-grey-200 disabled:bg-background focus:outline-none pr-4 py-2.5 font-regular text-sm text-black"
        placeholder={
          placeholder ? "" : `Ej. Calle 123, Ciudad, Provincia, País.`
        }
      />
      {!isFocused && !value && placeholder && (
        <div className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-grey-200">
          {placeholder}
        </div>
      )}
    </div>
  );
}
