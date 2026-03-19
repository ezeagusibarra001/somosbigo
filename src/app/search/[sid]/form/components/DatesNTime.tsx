import Col from "@/app/components/Col";
import Skeleton from "@/app/components/Skeleton";
import { useSearch } from "@/app/search/context/SearchContext";
import { api } from "@/config/axios.config";
import { useApp } from "@/context/AppContext";
import { Schedule } from "@/types/schedules.types";
import { getDayOfWeek } from "@/utils/app/dates";
import { AxiosResponse } from "axios";
import React, { useCallback, useEffect, useMemo } from "react";
import useSWR from "swr";
import GuarderiaDeDiaTime from "./time/GuarderiaDeDiaTime";
import CheckInNCheckOutTime from "./time/CheckInNCheckOutTime";
import MultiDays from "./time/MultiDays";
import RangeDays from "./time/RangeDays";
import MultiTimeSchedule from "./time/MultiTimeSchedule";
import { generateDefaultSchedule } from "@/utils/app/schedules";
import { SERVICES } from "@/constants/Services";
import ServiceExcecutions from "./ServiceExcecutions";

interface DatesNTime {
  kid: string | null;
}

export default function DatesNTime({ kid }: DatesNTime) {
  const { form } = useApp();
  const { targetService } = useSearch();

  const { data, isLoading } = useSWR<AxiosResponse<{ resource: any }>>(
    `/work-schedules/keepers/${kid}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  const schedules: Schedule = data?.data.resource || {};

  const targetSchedule = useMemo(() => {
    if (targetService && schedules && !isLoading) {
      return schedules[targetService.petServiceId] || generateDefaultSchedule();
    }
  }, [schedules, targetService, isLoading]);

  const targetHourList = useCallback(
    (day: string) => {
      if (targetSchedule)
        return targetSchedule.find((ts) => ts.day === getDayOfWeek(day));
    },
    [targetSchedule, form]
  );

  if (!form || isLoading || !targetSchedule || !targetHourList) {
    return <Skeleton count={2} />;
  }

  return (
    <Col>
      {/* ALOJAMIENTO FECHAS */}
      <RangeDays />
      {/* GUARDERIA DE DIA / VISITAS EN CASA / PASEOS FECHAS */}
      <MultiDays />
      {/* ALOJAMIENTO Y GUARDERIA DE DIA HORARIOS */}
      <CheckInNCheckOutTime targetHourList={targetHourList} />
      {/* VISITAS EN CASA Y PASEOS HORARIOS */}
      {(targetService?.petServiceId === SERVICES["visitas-en-casa"] ||
        targetService?.petServiceId === SERVICES["paseos"]) && (
        <ServiceExcecutions />
      )}
    </Col>
  );
}
