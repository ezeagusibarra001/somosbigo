import { parseDateStringToDate } from "@/utils/app/dates";
import { CalendarDaysIcon, CalendarIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import es from "date-fns/locale/es";
import { subDays } from "date-fns";
import { classNames } from "@/utils/app/className";
registerLocale("es", es as any);

interface DateInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  isBirthDate?: boolean;
  errorMessage?: string;
  borderRadius?: string;
  label?: string;
  withPortal?: boolean;
}

export default function DateInput({
  value,
  onChange,
  placeholder = "Seleccionar",
  error = false,
  disabled = false,
  isBirthDate = false,
  errorMessage = "Fecha invalida",
  borderRadius = "rounded-full",
  label,
  withPortal = true,
}: DateInputProps) {
  const [goBack, setGoBack] = useState(false);
  const [style, setStyle] = useState("");
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && value.charAt(value.length - 1) === "/") {
      setGoBack(true);
      onChange(value.slice(0, -1));
    }
  };

  const handleInputChange = (date: Date) => {
    if (goBack) {
      setGoBack(false);
      return;
    }

    let formattedDate = "";
    const numericValue = date
      ?.toLocaleDateString("en-GB")
      .replace(/[^0-9]/g, "");
    if (!numericValue) return null;

    if (numericValue.length >= 2) {
      formattedDate += numericValue.slice(0, 2) + "/";
    } else {
      formattedDate += numericValue;
    }

    if (numericValue.length >= 4) {
      formattedDate += numericValue.slice(2, 4) + "/";
    } else if (numericValue.length >= 2) {
      formattedDate += numericValue.slice(2);
    }

    if (numericValue.length > 4) {
      formattedDate += numericValue.slice(4, 8);
    } else if (numericValue.length > 0) {
      formattedDate += numericValue.slice(4);
    }

    onChange(formattedDate);
  };
  const yesterday = subDays(new Date(), 1);

  return (
    <div className={`mx-auto grid w-full ${style}`}>
      {label && (
        <label className="text-grey-500 font-regular pb-2">{label}</label>
      )}
      <DatePicker
        toggleCalendarOnIconClick
        popperPlacement="top-start"
        onCalendarClose={() => {
          setStyle("pointer-events-none");
          setTimeout(() => {
            setStyle("");
          }, 300);
        }}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholderText={placeholder}
        customInput={
          <div
            className={classNames(
              borderRadius,
              "w-full bg-white rounded-md cursor-pointer focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background"
            )}
          >
            <div className="flex gap-1 items-center pl-2.5">
              <CalendarIcon className="text-grey-400 w-5 h-5" />
              <div>
                {value ? (
                  <p className="font-regular text-sm text-black">{value}</p>
                ) : (
                  <p className="text-grey-400 font-regular text-sm">
                    {placeholder}
                  </p>
                )}
              </div>
            </div>
          </div>
        }
        selected={parseDateStringToDate(value)}
        onChange={(date: Date) => {
          handleInputChange(date);
        }}
        dateFormat="dd/MM/yyyy"
        withPortal={withPortal}
        locale="es"
        excludeDateIntervals={
          isBirthDate ? [] : [{ start: yesterday, end: new Date(1900, 0, 1) }]
        }
        showMonthDropdown={isBirthDate}
        showYearDropdown={isBirthDate}
        dropdownMode="select"
      />
      {error && <p className="text-xs mt-1 text-red-500">{errorMessage}</p>}
    </div>
  );
}
