import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import RadioButtonsGroup from "@/app/components/RadioButtonsGroup";
import Container from "@/app/cuidador/perfil/components/Container";
import React from "react";

interface Step2 {
  loading: boolean;
  setOpenModal: (open: boolean) => void;
  feedback: string;
  setFeedback: (feedback: string) => void;
}

export default function Step2({
  loading,
  setOpenModal,
  feedback,
  setFeedback,
}: Step2) {
  return (
    <Container
      isLoading={false}
      title={"Eliminar cuenta"}
      subtitle={
        "Al eliminar tu cuenta tus datos serán borrados de la plataforma."
      }
    >
      <Col>
        <h4>
          Marca cual fue el motivo por el cual quieres eliminar tu cuenta:
        </h4>
        <RadioButtonsGroup
          gap="gap-4"
          fontSize="text-base"
          name={"feedback"}
          options={[
            {
              label: "No proporciono mas servicios de mascotas",
              value: "No proporciono mas servicios de mascotas",
            },
            {
              label: "Mala experiencia",
              value: "Mala experiencia",
            },
            {
              label: "Problemas de privacidad",
              value: "Problemas de privacidad",
            },
            {
              label: "Es temporal",
              value: "Es temporal",
            },
            {
              label: "Otro",
              value: "Otro",
              needMoreInfo: true,
            },
          ]}
          selectedValue={feedback}
          onChange={(value) => setFeedback(value)}
        />
        <Button
          text="Eliminar cuenta"
          color="red"
          disabled={loading || !feedback}
          onClick={() => setOpenModal(true)}
        />
      </Col>
    </Container>
  );
}
