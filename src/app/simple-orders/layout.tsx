"use client";
import React from "react";
import Metadata from "../components/Metadata";
import { PetProvider } from "../mis-mascotas/context/PetContext";
import { SimpleOrderProvider } from "./context/SimpleOrderContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Metadata
        title={"Registra Tus Mascotas en Argentina | SomosBigo"}
        description={
          "Registra tus mascotas en SomosBigo en Argentina. Conecta con cuidadores expertos que ofrecen alojamiento, guardería, visitas y paseos."
        }
      />
      <PetProvider>
        <SimpleOrderProvider>{children}</SimpleOrderProvider>
      </PetProvider>
    </>
  );
}
