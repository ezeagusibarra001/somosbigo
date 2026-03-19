"use client";
import React from "react";
import { PetProvider } from "./context/PetContext";
import Metadata from "../components/Metadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Metadata
        title={"Registra Tus Mascotas en Argentina | SomosBigo"}
        description={
          "Registra tus mascotas en SomosBigo en Argentina. Conecta con cuidadores expertos que ofrecen alojamiento, guardería, visitas y paseos."
        }
      />
      <PetProvider>{children}</PetProvider>
    </>
  );
}
