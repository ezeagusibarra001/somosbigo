import MultipleDatesInput from "@/app/components/MultipleDatesInput";
import RangeDateInput from "@/app/components/RangeDateInput";
import Toggler from "@/app/components/Toggler";
import { obtenerDiasOcupados } from "@/utils/app/dates";
import React, { useState } from "react";

interface SmartDatesSelector {
  onChange: (
    dates: string[],
    checkin: string,
    checkout: string,
    isMultipleDates: boolean
  ) => void;
  dates: string[];
  checkin: string;
  checkout: string;
}

export default function SmartDatesSelector({
  onChange,
  dates,
  checkin,
  checkout,
}: SmartDatesSelector) {
  const [isMultipleDates, setIsMultipleDates] = useState(false);

  return (
    <div className="flex gap-4 items-center flex-wrap">
      {isMultipleDates ? (
        <MultipleDatesInput
          onChange={(dates, checkin, checkout) => {
            onChange(dates, checkin, checkout, isMultipleDates);
          }}
          dates={dates}
        />
      ) : (
        <RangeDateInput
          start={checkin}
          end={checkout}
          onChange={(s, e) => {
            onChange(obtenerDiasOcupados(s, e), s, e, isMultipleDates);
          }}
        />
      )}
      <Toggler
        onChange={setIsMultipleDates}
        title={"Quiero seleccionar múltiples fechas"}
        value={isMultipleDates}
      />
    </div>
  );
}
