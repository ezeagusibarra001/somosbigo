import useGetContentServerSide from "@/hooks/cms/useGetContentServerSide";
import React from "react";

export const dynamic = "force-dynamic";
import { BlocksRenderer } from "../components/cms/BlocksRenderer";
import Col from "../components/Col";
import Connect from "../components/Connect";
import Skeleton from "../components/Skeleton";

export const metadata = {
  title: "Términos y Condiciones de Uso | SomosBigo: Cuidado de Mascotas",
  description:
    "Conoce los términos y condiciones de uso de SomosBigo para acceder a servicios de cuidado de mascotas confiables en Argentina.",
};

export default async function TerminosYCondiciones() {
  const response = await useGetContentServerSide({
    path: "/terminos-y-condiciones",
  });

  if (!response) {
    return <Skeleton count={4} />;
  }

  return (
    <div className="w-full md:w-3/4 mx-auto h-full px-4 pb-4">
      <Col>
        <h2 className="mt-6 text-center text-2xl">
          TÉRMINOS Y CONDICIONES DEL SERVICIO
        </h2>
        <BlocksRenderer content={response.terminosYCondiciones} />
        <Connect href="/" text="Ir al inicio" />
      </Col>
    </div>
  );
}
