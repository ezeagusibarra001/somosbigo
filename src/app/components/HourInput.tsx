import { parseDateStringToTime } from "@/utils/app/dates";
import { ClockIcon } from "@heroicons/react/24/outline";
import React from "react";
import DatePicker from "react-datepicker";

interface InputProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  label?: string;
  withPortal?: boolean;
  timeIntervals?: number;
  availableDates?: { minDate?: string; maxDate?: string };
}

export default function HourInput({
  value,
  onChange,
  placeholder,
  error,
  errorMessage,
  disabled = false,
  label,
  withPortal = false,
  timeIntervals = 15,
  availableDates,
}: InputProps) {
  const handleInputChange = (date: Date | null) => {
    if (!date) {
      onChange("");
      return;
    }
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    onChange(`${hours}:${minutes}`);
  };

  const generateExcludedTimes = (): Date[] => {
    const excludedTimes: Date[] = [];
    const minTime = availableDates?.minDate
      ? parseDateStringToTime(availableDates.minDate)
      : null;
    const maxTime = availableDates?.maxDate
      ? parseDateStringToTime(availableDates.maxDate)
      : null;

    if (!minTime || !maxTime) {
      return excludedTimes;
    }

    const baseDate = new Date(1970, 0, 1);
    const normalizedMinTime = new Date(baseDate);
    normalizedMinTime.setHours(minTime.getHours(), minTime.getMinutes(), 0, 0);

    const normalizedMaxTime = new Date(baseDate);
    normalizedMaxTime.setHours(maxTime.getHours(), maxTime.getMinutes(), 0, 0);

    for (let i = 0; i < 24 * 60; i += timeIntervals) {
      const time = new Date(baseDate.getTime() + i * 60000);
      if (time < normalizedMinTime || time > normalizedMaxTime) {
        excludedTimes.push(time);
      }
    }

    return excludedTimes;
  };

  return (
    <div className="flex flex-col w-full">
      {label && <p className="font-regular pb-2 text-black">{label}</p>}
      <DatePicker
        className="w-full bg-white rounded-md indent-2.5 focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background"
        selected={value ? parseDateStringToTime(value) : null}
        onChange={(date) => handleInputChange(date)}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={timeIntervals}
        timeCaption="Hora"
        timeFormat="HH:mm"
        dateFormat="HH:mm"
        placeholderText={placeholder}
        disabled={disabled}
        withPortal={withPortal}
        excludeTimes={generateExcludedTimes()}
        customInput={
          <div
            className={
              "w-full bg-white rounded-md cursor-pointer focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background"
            }
          >
            <div className="flex gap-1 items-center pl-2.5">
              <ClockIcon className="text-grey-400 w-5 h-5" />
              <div>
                {value ? (
                  <p className="font-regular text-sm text-black">{value}</p>
                ) : (
                  <p className="text-background-stroke/50 font-regular text-sm">
                    {placeholder}
                  </p>
                )}
              </div>
            </div>
          </div>
        }
      />
      {error && <p className="text-xs mt-1 text-red-500">{errorMessage}</p>}
    </div>
  );
}
