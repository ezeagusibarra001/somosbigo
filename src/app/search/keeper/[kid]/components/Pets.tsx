import Col from "@/app/components/Col";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import PetBox from "../../components/pets/PetBox";
import Accordion from "@/app/components/Accordion";
import { Pet } from "@/types/keeper.types";

interface Pets {
  pets?: Pet[];
}

export default function Pets({ pets }: Pets) {
  return (
    <div className="md:col-span-4">
      <Col gap="sm">
        <SectionTitle className="hidden md:flex" section="pets" />
        <div className="hidden md:block">
          <PetBox petsArray={pets} />
        </div>
      </Col>
      <Accordion
        className="md:hidden"
        buttonComponent={<SectionTitle section="pets" />}
      >
        <PetBox petsArray={pets} />
      </Accordion>
    </div>
  );
}
