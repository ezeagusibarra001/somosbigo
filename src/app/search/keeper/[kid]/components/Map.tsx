import Col from "@/app/components/Col";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import MapComponent from "../../components/location/MapComponent";
import { Keeper, KeeperProfile } from "@/types/keeper.types";
import Accordion from "@/app/components/Accordion";

interface Map {
  keeper?: KeeperProfile;
}

export default function Map({ keeper }: Map) {
  return (
    <div className="md:col-span-4">
      <Col gap="sm">
        <SectionTitle className="hidden md:flex" section="map" />
        <div className="hidden md:block">
          <MapComponent
            customMarkerIconUserProp={{
              fillOpacity: 0.4,
              scale: 30,
            }}
            address={`${keeper?.locality}, ${keeper?.province}`}
            lat={parseFloat(keeper?.lat as unknown as string)}
            lng={parseFloat(keeper?.lng as unknown as string)}
            description={keeper?.locationDescription || ""}
          />
        </div>
      </Col>
      <Accordion
        className="md:hidden"
        buttonComponent={<SectionTitle section="map" />}
      >
        <MapComponent
          customMarkerIconUserProp={{
            fillOpacity: 0.4,
            scale: 30,
          }}
          address={`${keeper?.locality}, ${keeper?.province}`}
          lat={parseFloat(keeper?.lat as unknown as string)}
          lng={parseFloat(keeper?.lng as unknown as string)}
          description={keeper?.locationDescription || ""}
        />
      </Accordion>
    </div>
  );
}
