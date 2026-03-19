import Col from "@/app/components/Col";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import PricesCol from "../../components/schedules/PricesCol";
import { KeeperProfile } from "@/types/keeper.types";
import Accordion from "@/app/components/Accordion";

interface Prices {
  keeper?: KeeperProfile;
}

export default function Prices({ keeper }: Prices) {
  return (
    <>
      <Col gap="sm">
        <SectionTitle className="hidden md:flex" section="prices" />
        <div className="hidden md:block">
          <PricesCol services={keeper?.services} />
        </div>
      </Col>
      <Accordion
        className="md:hidden"
        buttonComponent={<SectionTitle section="prices" />}
      >
        <PricesCol services={keeper?.services} />
      </Accordion>
    </>
  );
}
