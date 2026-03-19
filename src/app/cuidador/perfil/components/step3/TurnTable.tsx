"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SERVICES_ID } from "@/constants/Services";

export interface ScheduleTime {
  day: number;
  time: string[][];
}

export interface Schedule {
  [x: string]: ScheduleTime[];
}

interface TurnTable {
  initialSchedule: Schedule;
  onScheduleChange: (newSchedule: Schedule) => void;
}

const diasSemana = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];
const periodos = ["Mañana", "Tarde", "Noche"];
const rangosHorarios = [
  ["06:00", "12:00"],
  ["12:00", "18:00"],
  ["18:00", "23:59"],
];

export default function TurnTable({
  initialSchedule,
  onScheduleChange,
}: TurnTable) {
  const [localSchedule, setLocalSchedule] = useState<Schedule>(initialSchedule);

  useEffect(() => {
    setLocalSchedule(initialSchedule);
  }, [initialSchedule]);

  const handleCheckboxChange = (
    servicio: string,
    day: number,
    periodo: number
  ) => {
    const newSchedule = { ...localSchedule };
    if (!newSchedule[servicio]) {
      newSchedule[servicio] = [];
    }
    let daySchedule = newSchedule[servicio].find((s) => s.day === day);

    if (!daySchedule) {
      daySchedule = { day, time: [[], [], []] };
      newSchedule[servicio].push(daySchedule);
    }

    const timeExists =
      daySchedule.time[periodo] && daySchedule.time[periodo].length > 0;
    daySchedule.time[periodo] = timeExists ? [] : [...rangosHorarios[periodo]];

    setLocalSchedule(newSchedule);
    onScheduleChange(newSchedule);
  };

  const isChecked = (
    servicio: string,
    day: number,
    periodo: number
  ): boolean => {
    if (!localSchedule[servicio]) return false;
    const daySchedule = localSchedule[servicio].find((s) => s.day === day);
    return !!daySchedule && daySchedule.time[periodo]?.length > 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto"
    >
      {Object.keys(localSchedule).map((servicio) => (
        <div key={servicio} className="mb-8">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700 first-letter:capitalize">
            {SERVICES_ID[servicio as keyof typeof SERVICES_ID].replaceAll(
              "-",
              " "
            )}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2"></th>
                  {diasSemana.map((dia) => (
                    <th key={dia} className="border p-2 text-center">
                      {dia}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {periodos.map((periodo, periodoIndex) => (
                  <tr key={periodo}>
                    <td className="border p-2 font-semibold bg-gray-50">
                      <div>{periodo}</div>
                      <div className="text-xs text-gray-500">{`${rangosHorarios[periodoIndex][0]} - ${rangosHorarios[periodoIndex][1]}`}</div>
                    </td>
                    {diasSemana.map((_, diaIndex) => (
                      <td
                        key={`${periodo}-${diaIndex}`}
                        className="border p-2 text-center"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked(
                              servicio,
                              diaIndex,
                              periodoIndex
                            )}
                            onChange={() =>
                              handleCheckboxChange(
                                servicio,
                                diaIndex,
                                periodoIndex
                              )
                            }
                            className="form-checkbox h-5 w-5 accent-primary-500 transition duration-150 ease-in-out"
                          />
                        </motion.div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
