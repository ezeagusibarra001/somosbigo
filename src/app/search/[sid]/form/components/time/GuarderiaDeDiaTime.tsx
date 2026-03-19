import HourInput from "@/app/components/HourInput";
import Row from "@/app/components/Row";
import { useSearch } from "@/app/search/context/SearchContext";
import { SERVICES } from "@/constants/Services";
import { useApp } from "@/context/AppContext";
import { ScheduleTime } from "@/types/schedules.types";
import React from "react";

interface GuarderiaDeDiaTime {
  targetHourList: (day: string) => ScheduleTime | undefined;
}

export default function GuarderiaDeDiaTime({
  targetHourList,
}: GuarderiaDeDiaTime) {
  const { form } = useApp();
  const { targetService, timeForm, setTimeForm } = useSearch();

  const entryHours = targetHourList(form.checkin);
  const exitHours = targetHourList(form.checkout);

  return (
    targetService?.petServiceId === SERVICES["guarderia-de-dia"] && (
      <Row>
        <HourInput
          label={"Horario de entrada:"}
          withPortal
          value={timeForm?.timeIn}
          placeholder="Entrada"
          onChange={(value) =>
            setTimeForm({
              ...timeForm,
              timeIn: value,
            })
          }
          timeIntervals={30}
          availableDates={{
            minDate: entryHours?.time?.[0]?.[0] ?? undefined,
            maxDate: entryHours?.time?.[0]?.[1] ?? undefined,
          }}
        />
        <HourInput
          label={"Horario de salida:"}
          withPortal
          value={timeForm?.timeOut}
          placeholder="Salida"
          onChange={(value) =>
            setTimeForm({
              ...timeForm,
              timeOut: value,
            })
          }
          timeIntervals={30}
          availableDates={{
            minDate: exitHours?.time?.[0]?.[0] ?? undefined,
            maxDate: exitHours?.time?.[0]?.[1] ?? undefined,
          }}
        />
      </Row>
    )
  );
}
