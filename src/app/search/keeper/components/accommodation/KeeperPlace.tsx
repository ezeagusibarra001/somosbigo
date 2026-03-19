import React from "react";
import CardWrapper from "../CardWrapper";
import Row from "@/app/components/Row";
import Info from "./Info";
import Photos from "./Photos";
import { KeeperProfile } from "@/types/keeper.types";
import LoadingWrapper from "@/app/components/LoadingWrapper";
import { useSearchParams } from "next/navigation";
import { PET_TYPE, SERVICES } from "@/constants/Services";

export default function KeeperPlace({ keeper }: { keeper?: KeeperProfile }) {
  const searchParams = useSearchParams();
  const petServiceId = searchParams.get("petServiceId");
  const searchService = keeper?.services.find(
    (s) =>
      s.petServiceId === petServiceId ||
      s.petServiceId === SERVICES["alojamiento"] ||
      s.petServiceId === SERVICES["guarderia-de-dia"]
  );
  return (
    <CardWrapper>
      <Row reverseOnMobile>
        <LoadingWrapper count={2} loading={!keeper}>
          <Info
            description={keeper?.locationDescription || ""}
            locationType={keeper?.locationType || "casa"}
            hasKids={!!keeper?.hasKids}
            hasPets={!!keeper?.hasPet}
            takesCats={
              !!searchService?.petTypes.find((ps) => ps.id === PET_TYPE["cat"])
            }
            maxPetSizeId={searchService?.maxPetSize}
          />
        </LoadingWrapper>
        <LoadingWrapper count={2} loading={!keeper}>
          <Photos
            photos={
              keeper?.accommodationPhotos?.map((kp) =>
                typeof kp.image === "string"
                  ? kp.image
                  : URL.createObjectURL(kp?.image as File)
              ) || []
            }
          />
        </LoadingWrapper>
      </Row>
    </CardWrapper>
  );
}
