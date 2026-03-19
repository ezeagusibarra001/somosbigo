import { Keeper, KeeperProfile } from "@/types/keeper.types";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import KeeperPlace from "../../components/accommodation/KeeperPlace";
import Accordion from "@/app/components/Accordion";
import { SERVICES } from "@/constants/Services";

interface KeeperAccommodation {
  keeper?: KeeperProfile;
}

export default function KeeperAccommodation({ keeper }: KeeperAccommodation) {
  if (
    keeper?.services?.find(
      (s) =>
        s.petServiceId === SERVICES["alojamiento"] ||
        s.petServiceId === SERVICES["guarderia-de-dia"]
    )
  ) {
    return (
      <>
        <SectionTitle className="hidden md:flex" section="about-home" />
        <div className="hidden md:block">
          <KeeperPlace keeper={keeper} />
        </div>
        <Accordion
          className="md:hidden"
          buttonComponent={<SectionTitle section="about-home" />}
        >
          <KeeperPlace keeper={keeper} />
        </Accordion>
      </>
    );
  }
}
