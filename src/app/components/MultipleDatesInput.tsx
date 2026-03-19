import React, { useEffect, useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale/es";
registerLocale("es", es as any);
import { CalendarIcon } from "@heroicons/react/24/outline";

interface Props {
  onChange: (dates: string[], checkin: string, checkout: string) => void;
  dates: string[];
  withPortal?: boolean;
  label?: string;
}

export default function MultipleDatesInput({
  onChange,
  dates,
  withPortal = true,
  label,
}: Props) {
  const [style, setStyle] = useState("");
  const [selectedDates, setSelectedDates] = useState<Date[]>(
    dates.map((date) => {
      const [day, month, year] = date.split("/");
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    })
  );
  const toggleDate = (date: Date | null) => {
    if (date) {
      const index = selectedDates.findIndex(
        (d) => d.getTime() === date.getTime()
      );
      if (index !== -1) {
        setSelectedDates(selectedDates.filter((_, i) => i !== index));
      } else {
        setSelectedDates([...selectedDates, date]);
      }
    }
  };
  const today = new Date();

  useEffect(() => {
    const parseDates = selectedDates.map((date: Date) => {
      const day = date.getDate().toString().padStart(2, "0");
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    });
    const sortedDates = [...selectedDates].sort(
      (a, b) => a.getTime() - b.getTime()
    );
    const checkin =
      sortedDates.length > 0 ? sortedDates[0].toLocaleDateString("en-GB") : "";
    const checkout =
      sortedDates.length > 1
        ? sortedDates[sortedDates.length - 1].toLocaleDateString("en-GB")
        : checkin;
    onChange(parseDates, checkin, checkout);
  }, [selectedDates]);

  return (
    <div
      className={`mx-auto flex flex-col gap-2 w-full ${style}`}
      data-testid="multiple-dates-input"
    >
      {label && <label className="text-grey-500 font-regular">{label}</label>}
      <DatePicker
        onCalendarClose={() => {
          setStyle("pointer-events-none");
          setTimeout(() => {
            setStyle("");
          }, 300);
        }}
        highlightDates={selectedDates}
        onChange={(date) => toggleDate(date)}
        disabledKeyboardNavigation
        locale="es"
        withPortal={withPortal}
        shouldCloseOnSelect={false}
        excludeDateIntervals={[{ start: today, end: new Date(1900, 0, 1) }]}
        customInput={
          <div className="w-full bg-white rounded-md cursor-pointer focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background">
            <div className="flex gap-1 items-center pl-2.5">
              <CalendarIcon className="text-grey-400 w-5 h-5" />
              {selectedDates.length > 0 ? (
                <p className="font-regular text-sm text-black">{`${selectedDates[0].toLocaleDateString("en-GB")} ${
                  selectedDates.length > 1
                    ? `, (+ ${selectedDates.length - 1} fechas)`
                    : ""
                }`}</p>
              ) : (
                <p className="text-grey-400 font-regular text-sm">
                  Seleccionar
                </p>
              )}
            </div>
          </div>
        }
      />
    </div>
  );
}
