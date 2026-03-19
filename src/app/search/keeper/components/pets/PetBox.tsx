import React from "react";
import { Pet } from "@/types/keeper.types";
import PetComponent from "./PetComponent";
import Skeleton from "../../../../components/Skeleton";
import CardWrapper from "../CardWrapper";

interface PetBox {
  petsArray?: Pet[];
}

export default function PetBox({ petsArray }: PetBox) {
  return (
    <CardWrapper className="pb-8">
      {petsArray?.length === 0 && (
        <p className="text-grey-500 mt-8 ml-4 font-light">
          El cuidador no tiene mascotas registradas.
        </p>
      )}
      {!petsArray ? (
        <Skeleton noDots count={4} />
      ) : (
        petsArray.map((p) => <PetComponent key={p.id} p={p} />)
      )}
    </CardWrapper>
  );
}
