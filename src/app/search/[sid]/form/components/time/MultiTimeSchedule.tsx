import Col from "@/app/components/Col";
import HourInput from "@/app/components/HourInput";
import Toggler from "@/app/components/Toggler";
import { useSearch } from "@/app/search/context/SearchContext";
import { SERVICES } from "@/constants/Services";
import { PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import React, { useState, useEffect } from "react";

export default function MultiTimeSchedule() {
  const { targetService, daysOfWeek, schedules, setSchedules } = useSearch();
  const [allDays, setAllDays] = useState(false);

  const serviceTag =
    targetService?.petServiceId === SERVICES["visitas-en-casa"]
      ? "Visita"
      : "Paseo";

  const daysMap = {
    0: "Domingo",
    1: "Lunes",
    2: "Martes",
    3: "Miercoles",
    4: "Jueves",
    5: "Viernes",
    6: "Sabado",
  };

  useEffect(() => {
    if (!allDays) {
      setSchedules(
        daysOfWeek.map((day) => ({
          day,
          time: [""],
        }))
      );
    }
  }, [allDays, daysOfWeek]);

  const handleAddTime = (dayIndex: number) => {
    setSchedules((prevSchedules) => {
      const updatedSchedules = [...prevSchedules];
      updatedSchedules[dayIndex].time.push("");
      return updatedSchedules;
    });
  };

  const handleRemoveTime = (dayIndex: number, timeIndex: number) => {
    setSchedules((prevSchedules) => {
      const updatedSchedules = [...prevSchedules];
      updatedSchedules[dayIndex].time.splice(timeIndex, 1);
      return updatedSchedules;
    });
  };

  const handleTimeChange = (
    dayIndex: number,
    timeIndex: number,
    value: string
  ) => {
    setSchedules((prevSchedules) => {
      const updatedSchedules = [...prevSchedules];
      updatedSchedules[dayIndex].time[timeIndex] = value;

      if (allDays && dayIndex === 0) {
        return updatedSchedules.map((schedule, index) => {
          if (index === 0) return schedule;
          return {
            ...schedule,
            time: [...updatedSchedules[0].time],
          };
        });
      }

      return updatedSchedules;
    });
  };

  const handleTogglerChange = (value: boolean) => {
    setAllDays(value);
    if (value) {
      setSchedules((prevSchedules) =>
        prevSchedules.map((schedule, index) => {
          if (index === 0) return schedule;
          return {
            ...schedule,
            time: [...prevSchedules[0].time],
          };
        })
      );
    }
  };

  return (
    (targetService?.petServiceId === SERVICES["visitas-en-casa"] ||
      targetService?.petServiceId === SERVICES["paseos"]) && (
      <Col>
        <h4 className="text-grey-500 font-bold">
          ¿A qué hora te gustaría realizar el cuidado de tu mascota?
        </h4>
        <Toggler
          onChange={handleTogglerChange}
          title={"Utilizar los mismos horarios para todos los días"}
          value={allDays}
        />
        <h4 className="text-grey-500 font-bold">¿Qué hora?</h4>
        <Col testId="container-days">
          {allDays ? (
            <div className="flex flex-col gap-4">
              <h5 className="font-bold text-grey-500">Todos los días</h5>
              <div className="flex w-full gap-8 flex-wrap">
                {schedules[0].time.map((time, timeIndex) => (
                  <div key={timeIndex} className="flex gap-2 items-center">
                    <div className="w-[250px] flex flex-col gap-2">
                      <span className="font-regular text-gray-500">
                        {`${serviceTag} ${timeIndex + 1}`}
                      </span>
                      <HourInput
                        value={time}
                        onChange={(value) =>
                          handleTimeChange(0, timeIndex, value)
                        }
                      />
                    </div>
                    <div className="flex flex-col items-center justify-center h-full gap-2">
                      <button
                        disabled={schedules[0].time.length >= 3}
                        className="disabled:bg-gray-300 bg-primary-500 p-1 rounded-md w-7 h-7 text-white cursor-pointer"
                        onClick={() => handleAddTime(0)}
                      >
                        <PlusIcon />
                      </button>

                      <button
                        disabled={schedules[0].time.length <= 1}
                        className="disabled:text-gray-300 text-black w-7 h-7 p-1 rounded-md cursor-pointer"
                        onClick={() => handleRemoveTime(0, timeIndex)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            schedules.map((schedule, dayIndex) => (
              <div key={schedule.day} className="flex flex-col gap-4">
                <h5 className="font-bold text-grey-500">
                  {daysMap[schedule.day as keyof typeof daysMap]}
                </h5>
                <div className="flex w-full gap-8 flex-wrap">
                  {schedule.time.map((time, timeIndex) => (
                    <div key={timeIndex} className="flex gap-2 items-center">
                      <div className="w-[250px] flex flex-col gap-2">
                        <span className="font-regular text-gray-500">
                          {`${serviceTag} ${timeIndex + 1}`}
                        </span>
                        <HourInput
                          value={time}
                          onChange={(value) =>
                            handleTimeChange(dayIndex, timeIndex, value)
                          }
                        />
                      </div>
                      <div className="flex flex-col items-center justify-center h-full gap-2">
                        <button
                          disabled={schedule.time.length >= 3}
                          className="disabled:bg-gray-300 bg-primary-500 p-1 rounded-md w-7 h-7 text-white cursor-pointer"
                          onClick={() => handleAddTime(dayIndex)}
                        >
                          <PlusIcon />
                        </button>

                        <button
                          disabled={schedule.time.length <= 1}
                          className="disabled:text-gray-300 text-black w-7 h-7 p-1 rounded-md cursor-pointer"
                          onClick={() => handleRemoveTime(dayIndex, timeIndex)}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </Col>
      </Col>
    )
  );
}
