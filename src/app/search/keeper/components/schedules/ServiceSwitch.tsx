import React, { useState } from "react";
import { PetServiceData } from "@/types/keeper.types";
import { classNames } from "@/utils/app/className";
import ServiceItem from "./ServiceItem";
import SchedulesTable from "./SchedulesTable";
import { SERVICES } from "@/constants/Services";
import CardWrapper from "../CardWrapper";
import Skeleton from "../../../../components/Skeleton";
import { AxiosResponse } from "axios";
import useSWR from "swr";
import { api } from "@/config/axios.config";
import { Schedule } from "@/types/schedules.types";
import ServiceSelector from "./ServiceSelector";

interface ServiceSwitchProps {
  kid: string;
  services?: PetServiceData[];
  targetService?: PetServiceData;
  onServiceChange: (s: PetServiceData) => void;
}

export default function ServiceSwitch({
  kid,
  services,
  targetService,
  onServiceChange,
}: ServiceSwitchProps) {
  const { data, isLoading } = useSWR<AxiosResponse<{ resource: any }>>(
    `/work-schedules/keepers/${kid}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  const schedules: Schedule = data?.data.resource;
  return (
    <CardWrapper>
      {!services || !targetService || isLoading ? (
        <Skeleton noDots count={4} />
      ) : (
        <>
          <ServiceSelector
            targetService={targetService}
            services={services}
            onServiceChange={onServiceChange}
          />
          <SchedulesTable
            petServiceId={targetService.petServiceId}
            schedule={schedules[targetService.petServiceId]}
          />
        </>
      )}
    </CardWrapper>
  );
}
