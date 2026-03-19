import React, { ChangeEvent } from "react";

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  onChange: (checked: boolean) => void;
}

export default function Checkbox({
  label,
  checked,
  onChange,
  ...props
}: CheckboxProps) {
  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <div className="flex items-center">
      <input
        {...props}
        id="checkbox"
        type="checkbox"
        checked={checked}
        onChange={handleCheckboxChange}
        className="form-checkbox h-5 w-5 rounded-full accent-primary-500"
      />
      <label
        htmlFor="checkbox"
        className="ml-2 text-grey-500 text-xs font-regular"
      >
        {label}
      </label>
    </div>
  );
}
