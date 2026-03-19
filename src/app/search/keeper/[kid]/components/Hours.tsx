import Col from "@/app/components/Col";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import ServiceSwitch from "../../components/schedules/ServiceSwitch";
import { KeeperProfile, PetServiceData } from "@/types/keeper.types";
import Accordion from "@/app/components/Accordion";

interface Hours {
  kid: string;
  keeper?: KeeperProfile;
  targetService?: PetServiceData;
  setTargetService: (
    value: React.SetStateAction<PetServiceData | undefined>
  ) => void;
}

export default function Hours({
  kid,
  keeper,
  targetService,
  setTargetService,
}: Hours) {
  return (
    <>
      <Col gap="sm">
        <SectionTitle className="hidden md:flex" section="hours" />
        <div className="hidden md:block">
          <ServiceSwitch
            kid={kid}
            services={keeper?.services}
            targetService={targetService}
            onServiceChange={(s) => setTargetService(s)}
          />
        </div>
      </Col>
      <Accordion
        className="md:hidden"
        buttonComponent={<SectionTitle section="hours" />}
      >
        <ServiceSwitch
          kid={kid}
          services={keeper?.services}
          targetService={targetService}
          onServiceChange={(s) => setTargetService(s)}
        />
      </Accordion>
    </>
  );
}
