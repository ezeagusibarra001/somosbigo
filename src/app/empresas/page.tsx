"use client";
import React from "react";
import Banner from "@/app/empresas/components/Banner";
import PetsCards from "@/app/empresas/components/PetsCards";
import InfoCards from "@/app/empresas/components/InfoCards";
import Button from "@/app/empresas/components/Button";
import Metadata from "@/app/components/Metadata";

export default function Empresas() {
  return (
    <>
      <Metadata
        title={"Encuentra Cuidadores de Mascotas para tu Negocio | SomosBigo"}
        description={
          "Descubre los mejores cuidadores en SomosBigo. Encuentra alojamiento, guardería, visitas y paseos para tu mascota. ¡Reserva en línea!Conoce los términos y condiciones de uso de SomosBigo para acceder a servicios de cuidado de mascotas confiables en Argentina."
        }
      />
      <Banner
        title="¿Cómo funciona SomosBigo para empresas?"
        text="Las empresas le dan acceso a sus empleados a nuestros packs exclusivos de servicios de alojamiento, visitas en casa, guardería y paseos a traves de nuestra plataforma."
      />
      <PetsCards />
      <Banner
        title="¿Por qué elegirnos?"
        text="Estos son algunos de los beneficios que SomosBigo ofrece tanto para
    sus empleados como para usted."
      />
      <InfoCards section="BENEFITS" />
      <Banner
        title="¿Cómo implementar SomosBigo en tu empresa?"
        text="Descubre como SomosBigo puede transformar tu entorno laboral ofreciendo bienestar a tus empleados y mascotas, generando resultados revitalizantes que impulsaran tu equipo."
      />
      <InfoCards section="IMPLEMENTATION" />
      <div className="pb-8 px-8">
        <Button text="Consúltanos" linkTo="/empresas/contact" />
      </div>
    </>
  );
}
