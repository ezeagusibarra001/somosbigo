import React, { useEffect } from "react";
import Container from "./Container";
import Col from "@/app/components/Col";
import { useKeeper } from "../context/KeeperContext";
import TurnTable, { Schedule } from "./step3/TurnTable";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";
import { PetServiceData } from "@/types/keeper.types";

export default function SmartSchedules() {
  const { schedules, setSchedules, setLoading, activeTab } = useKeeper();
  const { data, isError, isLoading } = useKeeperRegister("schedules");
  const {
    data: dataServices,
    isError: isErrorServices,
    isLoading: isLoadingServices,
  } = useKeeperRegister("services");

  const services: PetServiceData[] = dataServices?.resource;

  useEffect(() => {
    if (data && !isError && !isErrorServices) {
      const schedules: Schedule | undefined = services?.reduce(
        (acc, service) => {
          if (service.petServiceId) {
            acc[service.petServiceId] =
              data.resource[service.petServiceId] || [];
          }
          return acc;
        },
        {} as Schedule
      );
      setSchedules(schedules);
      setLoading(false);
    }
  }, [data, isError, services, activeTab]);

  return (
    <div>
      <h4 className="font-bold text-2xl text-primary-800 text-center hidden md:block">
        Establece tu franja horaria
      </h4>
      <Container
        isLoading={isLoading || isLoadingServices}
        skeletonQty={3}
        subtitle="Establece horarios de ingreso y salida para las mascotas en tu alojamiento. Asegúrate de mantenerlos actualizados para facilitar la programación y garantizar una mejor coordinación con los dueños de las mascotas."
        title={"Establece y gestiona tus horarios de disponibilidad"}
      >
        <Col>
          <TurnTable
            initialSchedule={schedules || {}}
            onScheduleChange={setSchedules}
          />
        </Col>
      </Container>
    </div>
  );
}
