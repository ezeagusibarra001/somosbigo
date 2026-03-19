import Col from "@/app/components/Col";
import React from "react";
import SectionTitle from "../../components/SectionTitle";
import BoxComments from "../../components/opinions/BoxComments";
import Accordion from "@/app/components/Accordion";

export default function Comments({ kid }: { kid: string }) {
  return (
    <div className="md:col-span-8">
      <Col gap="sm">
        <SectionTitle className="hidden md:flex" section="comments" />
        <div className="hidden md:block">
          <BoxComments kid={kid} />
        </div>
      </Col>
      <Accordion
        className="md:hidden"
        buttonComponent={<SectionTitle section="comments" />}
      >
        <BoxComments kid={kid} />
      </Accordion>
    </div>
  );
}
