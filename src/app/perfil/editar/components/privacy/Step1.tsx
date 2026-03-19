import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import Container from "@/app/cuidador/perfil/components/Container";
import React from "react";
import { ViewStep } from "../Privacy";

interface Step1 {
  setView: (view: ViewStep) => void;
  loading: boolean;
}

export default function Step1({ setView, loading }: Step1) {
  return (
    <Container
      isLoading={false}
      title={"Eliminar cuenta"}
      subtitle={
        "Al eliminar tu cuenta tus datos serán borrados de la plataforma."
      }
    >
      <Col>
        <ul className="list-disc flex flex-col gap-4 list-inside">
          <li>Si eliminas tu cuenta, tu perfil será eliminado de SomosBigo</li>
          <li>Si necesitas ayuda contacta a nuestro soporte</li>
          <li>El proceso puede tardar unos minutos.</li>
          <li>
            Si eres cuidador, tu perfil no aparecerá mas cuando los dueños
            busquen servicios.
          </li>
          <li>
            Si tienes dinero en tu cuenta, se enviara a la cuenta asociada a tu
            perfil.
          </li>
        </ul>
        <Button
          text="Continuar"
          disabled={loading}
          onClick={() => setView(1)}
          color="red"
        />
      </Col>
    </Container>
  );
}
