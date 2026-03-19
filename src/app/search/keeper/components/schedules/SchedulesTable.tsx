import { daysMap } from "@/constants/Cuidadores";
import { SERVICES } from "@/constants/Services";
import { ScheduleTime } from "@/types/schedules.types";
import React from "react";

interface SchedulesTable {
  schedule: ScheduleTime[];
  petServiceId: string;
}

export default function SchedulesTable({
  schedule,
  petServiceId,
}: SchedulesTable) {
  const isAlojamiento = SERVICES["alojamiento"] === petServiceId;

  if (!schedule || schedule.length === 0) {
    return (
      <div className="p-2 text-grey-500 font-regular">
        El cuidador aun no cargó los horarios.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-2">
      {/* {isAlojamiento && (
        <div className="grid grid-cols-4 justify-between font-regular text-grey-500">
          <p></p>
          <p>Entrada</p>
          <p>Salida</p>
        </div>
      )} */}
      {schedule.map((s) => (
        <div
          key={s.day}
          className="grid grid-cols-4 justify-between font-bold text-black"
        >
          <p className="font-regular text-grey-500">
            {daysMap[s.day as keyof typeof daysMap]}
          </p>
          {s.time.map((t, i) => (
            <p key={i}>
              {t[0]} - {t[1]}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
