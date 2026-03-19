import React, { ChangeEvent, KeyboardEvent } from "react";

type TextAreaProps = {
  value?: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  name?: string;
  placeholder?: string;
  sufixIcon?: React.ReactNode;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  label?: string;
  rows?: number;
};

export default function TextArea({
  value,
  onChange,
  name,
  placeholder,
  sufixIcon,
  error,
  errorMessage,
  disabled = false,
  label,
  rows = 3,
}: TextAreaProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      const cursorPosition = e.currentTarget.selectionStart;
      const valueBeforeCursor = value?.substring(0, cursorPosition) || "";
      const valueAfterCursor = value?.substring(cursorPosition) || "";

      onChange({
        ...e,
        target: {
          ...e.target,
          value: valueBeforeCursor + "\n" + valueAfterCursor,
        },
      } as unknown as ChangeEvent<HTMLTextAreaElement>);
    }
  };

  return (
    <div className="w-full">
      {label && <p className="pb-2 font-regular">{label}</p>}
      <div className="flex relative items-center gap-2">
        <textarea
          className="w-full bg-white rounded-lg p-2 focus:outline-none border border-grey-200 disabled:bg-background"
          name={name}
          onChange={(e) => onChange(e)}
          onKeyDown={handleKeyDown}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          style={{ resize: "none" }}
        />
        <div className="absolute right-2.5 top-2.5 w-6 h-6">{sufixIcon}</div>
      </div>
      {error && <p className="text-xs mt-1 text-red-500">{errorMessage}</p>}
    </div>
  );
}
