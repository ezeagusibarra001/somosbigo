import React, { useEffect, useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import es from "date-fns/locale/es";
import { addDays } from "date-fns";
import { ArrowRightIcon, CalendarIcon } from "@heroicons/react/24/outline";
registerLocale("es", es as any);

interface Props {
  start: string;
  end: string;
  onChange: (start: string, end: string) => void;
  withPortal?: boolean;
  label?: string;
  allAvailable?: boolean;
}

export default function RangeDateInput({
  start,
  end,
  onChange,
  withPortal = true,
  label,
  allAvailable = false,
}: Props) {
  const [style, setStyle] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  useEffect(() => {
    const parseDate = (dateString: string) => {
      const [day, month, year] = dateString.split("/");
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    };
    setStartDate(start ? parseDate(start) : null);
    setEndDate(end ? parseDate(end) : null);
  }, []);

  useEffect(() => {
    const formattedStart = startDate?.toLocaleDateString("en-GB") || "";
    const formattedEnd = endDate?.toLocaleDateString("en-GB") || "";
    onChange(formattedStart, formattedEnd);
  }, [startDate, endDate]);

  const today = new Date();
  const tomorrow = addDays(new Date(), 1);

  const renderCustomInput = (placeholder: string, date: Date | null) => (
    <div className="w-full bg-white rounded-md cursor-pointer focus:outline-none pr-4 py-2 border border-grey-200 disabled:bg-background">
      <div className="flex gap-1 items-center pl-2.5">
        <CalendarIcon className="text-grey-400 w-5 h-5" />
        {date ? (
          <p className="font-regular text-sm text-black">
            {date.toLocaleDateString("en-GB")}
          </p>
        ) : (
          <p className="text-grey-400 font-regular text-sm">{placeholder}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-grey-500 font-regular pb-1">{label}</label>
      )}
      <div className={`mx-auto flex items-center gap-1.5 w-full ${style}`}>
        <div className="w-full">
          {/* <p className="pb-2 font-medium text-primary-800">Entrada</p> */}
          <DatePicker
            onCalendarClose={() => {
              setStyle("pointer-events-none");
              setTimeout(() => {
                setStyle("");
              }, 300);
            }}
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            startDate={startDate}
            endDate={endDate}
            selectsStart
            withPortal={withPortal}
            locale="es"
            dateFormat="dd/MM/yyyy"
            disabledKeyboardNavigation
            excludeDateIntervals={
              allAvailable ? [] : [{ start: today, end: new Date(1900, 0, 1) }]
            }
            customInput={renderCustomInput("Desde", startDate)}
          />
        </div>
        <ArrowRightIcon className="w-10 h-10 text-background-stroke" />
        <div className="w-full">
          {/* <p className="pb-2 font-medium text-primary-800">Salida</p> */}
          <DatePicker
            onCalendarClose={() => {
              setStyle("pointer-events-none");
              setTimeout(() => {
                setStyle("");
              }, 300);
            }}
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            startDate={startDate}
            endDate={endDate}
            selectsEnd
            withPortal={withPortal}
            locale="es"
            dateFormat="dd/MM/yyyy"
            disabledKeyboardNavigation
            excludeDateIntervals={
              allAvailable
                ? []
                : [{ start: tomorrow, end: new Date(1900, 0, 1) }]
            }
            customInput={renderCustomInput("Hasta", endDate)}
          />
        </div>
      </div>
    </div>
  );
}
