import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import HourInput from "@/app/components/HourInput";
import Item from "@/app/components/Item";
import Row from "@/app/components/Row";
import { useSearch } from "@/app/search/context/SearchContext";
import { SERVICES } from "@/constants/Services";
import { useApp } from "@/context/AppContext";
import { ScheduleTime } from "@/types/schedules.types";
import { classNames } from "@/utils/app/className";
import { generateTimeIntervals } from "@/utils/app/schedules";
import {
  ArrowUturnDownIcon,
  ArrowUturnLeftIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";

interface CheckInNCheckOutTimeProps {
  targetHourList: (day: string) => ScheduleTime | undefined;
}

export default function CheckInNCheckOutTime({
  targetHourList,
}: CheckInNCheckOutTimeProps) {
  const { form } = useApp();
  const { targetService, timeForm, setTimeForm } = useSearch();

  const checkinHours = targetHourList(form.checkin);
  const checkoutHours = targetHourList(form.checkout);

  const [showCheckinHourInput, setShowCheckinHourInput] = useState(false);
  const [showCheckoutHourInput, setShowCheckoutHourInput] = useState(false);

  const isFullDaySchedule = (hours: ScheduleTime | undefined) =>
    hours?.time?.[0]?.[0] === "00:00" && hours?.time?.[0]?.[1] === "23:59";

  useEffect(() => {
    setTimeForm({
      timeIn: "",
      timeOut: "",
    });
    setShowCheckinHourInput(false);
    setShowCheckoutHourInput(false);
  }, []);

  const checkinIntervals =
    checkinHours &&
    !isFullDaySchedule(checkinHours) &&
    checkinHours.time[0][0] &&
    checkinHours.time[0][1]
      ? generateTimeIntervals(checkinHours.time[0][0], checkinHours.time[0][1])
      : null;

  const checkOutIndex =
    targetService?.petServiceId === SERVICES["alojamiento"] ? 1 : 0;
  const checkoutIntervals =
    checkoutHours &&
    !isFullDaySchedule(checkoutHours) &&
    checkoutHours.time[checkOutIndex][0] &&
    checkoutHours.time[checkOutIndex][1]
      ? generateTimeIntervals(
          checkoutHours.time[checkOutIndex][0],
          checkoutHours.time[checkOutIndex][1]
        )
      : null;

  const checkInLabel = "Selecciona el horario de entrada:";
  const checkOutLabel = "Selecciona el horario de salida:";

  return (
    (targetService?.petServiceId === SERVICES["alojamiento"] ||
      targetService?.petServiceId === SERVICES["guarderia-de-dia"]) && (
      <Row>
        {!showCheckinHourInput &&
        checkinIntervals?.length &&
        checkinIntervals.length > 0 ? (
          <Item label={checkInLabel}>
            <div className="max-h-80 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                {checkinIntervals.map((interval, index) => (
                  <div key={index} className="max-w-64 mx-auto w-full">
                    <Button
                      variant={
                        timeForm?.timeIn === interval ? "primary" : "secondary"
                      }
                      text={interval}
                      onClick={() => {
                        setTimeForm({
                          ...timeForm,
                          timeIn: interval,
                        });
                      }}
                    />
                  </div>
                ))}
                <Button
                  variant="primary"
                  color="green"
                  text={"Otro"}
                  onClick={() => setShowCheckinHourInput(true)}
                />
              </div>
            </div>
          </Item>
        ) : (
          <div className="flex gap-2">
            <ArrowUturnLeftIcon
              className={classNames(
                isFullDaySchedule(checkinHours)
                  ? "cursor-not-allowed opacity-50"
                  : "cursor-pointer",
                "h-6 w-6 mx-auto text-primary bg-green text-white rounded-md p-1"
              )}
              onClick={() => setShowCheckinHourInput(false)}
            />
            <HourInput
              label={checkInLabel}
              withPortal
              value={timeForm?.timeIn}
              placeholder="Entrada"
              onChange={(value) => {
                setTimeForm({
                  ...timeForm,
                  timeIn: value,
                });
              }}
              timeIntervals={30}
            />
          </div>
        )}

        {!showCheckoutHourInput &&
        checkoutIntervals?.length &&
        checkoutIntervals.length > 0 ? (
          <Item label={checkOutLabel}>
            <div className="max-h-80 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                {checkoutIntervals.map((interval, index) => (
                  <div key={index} className="max-w-64 mx-auto w-full">
                    <Button
                      variant={
                        timeForm?.timeOut === interval ? "primary" : "secondary"
                      }
                      text={interval}
                      onClick={() => {
                        setTimeForm({
                          ...timeForm,
                          timeOut: interval,
                        });
                      }}
                    />
                  </div>
                ))}
                <Button
                  variant="primary"
                  color="green"
                  text={"Otro"}
                  onClick={() => setShowCheckoutHourInput(true)}
                />
              </div>
            </div>
          </Item>
        ) : (
          <div className="flex gap-2">
            <ArrowUturnLeftIcon
              className={classNames(
                isFullDaySchedule(checkoutHours)
                  ? "cursor-not-allowed opacity-50"
                  : "cursor-pointer",
                "h-6 w-6 mx-auto text-primary bg-green text-white rounded-md p-1"
              )}
              onClick={() => setShowCheckoutHourInput(false)}
            />
            <HourInput
              label={checkOutLabel}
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
            />
          </div>
        )}
      </Row>
    )
  );
}
