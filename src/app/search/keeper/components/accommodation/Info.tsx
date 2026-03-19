import Col from "@/app/components/Col";
import Row from "@/app/components/Row";
import { locationTypeComponent } from "@/utils/app/components/locationType";
import React from "react";
import CheckItem from "./CheckItem";
import PetItem from "./PetItem";
import { LocationType } from "@/types/global.types";

interface Info {
  description: string;
  locationType: LocationType;
  hasKids: boolean;
  hasPets: boolean;
  takesCats: boolean;
  maxPetSizeId?: string;
}

export default function Info({
  description,
  locationType,
  hasKids,
  hasPets,
  takesCats,
  maxPetSizeId,
}: Info) {
  const PET_SIZES_MAP = {
    "7ca22ec2-6265-49fc-905e-615a4eab124e": ["sm-dog"],
    "f9ae6e0a-d36d-4db5-9b89-4c3cd0f81879": ["sm-dog", "md-dog"],
    "80dd3815-f908-43a8-b6a4-32f5cd6f25cc": ["sm-dog", "md-dog", "lg-dog"],
    "e0c4abff-11c3-448e-a24a-1da075af927d": [
      "sm-dog",
      "md-dog",
      "lg-dog",
      "xl-dog",
    ],
  };

  return (
    <Col gap="xs">
      <h4 className="font-regular text-grey-500">Descripción de su hogar:</h4>
      <p className="font-regular text-grey-500 text-sm">{description}</p>
      <Row gap="xs">
        <Col gap="xs">
          <h6 className="font-regular text-grey-500">Para tener en cuenta:</h6>
          <div className="flex gap-2 items-center">
            {locationTypeComponent(locationType)}
          </div>
          <CheckItem
            text={hasKids ? "Si hay niños" : "No hay niños"}
            state={hasKids}
          />
          <CheckItem
            text={hasPets ? "Si tiene mascotas" : "No tiene mascotas"}
            state={hasPets}
          />
        </Col>
        <Col gap="xs">
          <h6 className="font-regular text-grey-500">Puede cuidar a perros:</h6>
          {PET_SIZES_MAP[maxPetSizeId as keyof typeof PET_SIZES_MAP]?.map(
            (p) => (
              <PetItem
                key={p}
                type={p as "sm-dog" | "md-dog" | "lg-dog" | "xl-dog"}
                visible
              />
            )
          )}
          <PetItem type={"cat"} visible={takesCats} />
        </Col>
      </Row>
    </Col>
  );
}
