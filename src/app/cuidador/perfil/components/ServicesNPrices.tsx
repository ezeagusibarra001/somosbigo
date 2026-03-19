import React, { useEffect } from "react";
import Container from "./Container";
import Col from "@/app/components/Col";
import KeeperServiceCard from "./step2/KeeperServiceCard";
import KeeperService from "./step2/KeeperService";
import { useKeeper } from "../context/KeeperContext";
import { SERVICES } from "@/constants/Services";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";
import { useValidate } from "@/hooks/keepers/useValidate";
import { servicesSchema } from "../schemas/servicesSchema";
import { Locale } from "@/constants/Global";

export default function ServicesNPrices() {
  const locale: Locale = "ar";
  const {
    activeTab,
    services,
    handleUpdateService,
    setServices,
    setLoading,
    setDisabled,
    loading,
  } = useKeeper();
  const { data, isError, isLoading } = useKeeperRegister("services");
  const { handleValidation } = useValidate(
    servicesSchema(locale as Locale),
    services
  );
  useEffect(() => {
    if (!services) return;
    const pass = handleValidation(services);
    setDisabled(!pass);
  }, [services]);

  useEffect(() => {
    if (data && !isError) {
      setServices(data.resource);
      setLoading(false);
    }
  }, [data]);

  return (
    <Container
      isLoading={isLoading || loading}
      skeletonQty={3}
      variant="secondary"
      title="Selecciona y completa los servicios que quieras ofrecer"
    >
      <Col>
        <KeeperServiceCard
          onClick={() => handleUpdateService("alojamiento")}
          isActive={
            !!services?.some(
              (service) => service.petServiceId === SERVICES.alojamiento
            )
          }
          icon={"cucha"}
          title={"Alojamiento"}
          subtitle={"La mascota pasará días y noches en tu vivienda"}
        >
          <KeeperService serviceType={"alojamiento"} />
        </KeeperServiceCard>
        <KeeperServiceCard
          onClick={() => handleUpdateService("visitas-en-casa")}
          isActive={
            !!services?.some(
              (service) => service.petServiceId === SERVICES["visitas-en-casa"]
            )
          }
          icon={"aDomicilio"}
          title={"Cuidado a domicilio"}
          subtitle={
            "El precio es por hora de visita. Podés agendar hasta 3 visitas por día. "
          }
        >
          <KeeperService serviceType={"visitas-en-casa"} />
        </KeeperServiceCard>
        <KeeperServiceCard
          onClick={() => handleUpdateService("guarderia-de-dia")}
          isActive={
            !!services?.some(
              (service) => service.petServiceId === SERVICES["guarderia-de-dia"]
            )
          }
          icon={"sunDog"}
          title={"Guardería de día"}
          subtitle={"La mascota se queda en tu casa durante el día"}
        >
          <KeeperService serviceType={"guarderia-de-dia"} />
        </KeeperServiceCard>
        <KeeperServiceCard
          onClick={() => handleUpdateService("paseos")}
          isActive={
            !!services?.some(
              (service) => service.petServiceId === SERVICES.paseos
            )
          }
          icon={"walkingDog"}
          title={"Paseos"}
          subtitle={
            "Ve hacia el domicilio de la mascota y acompáñala en su paseo"
          }
        >
          <KeeperService serviceType={"paseos"} />
        </KeeperServiceCard>
      </Col>
    </Container>
  );
}
