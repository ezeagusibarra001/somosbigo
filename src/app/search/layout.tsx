"use client";
import React from "react";
import { SearchProvider } from "./context/SearchContext";
import { PetProvider } from "../mis-mascotas/context/PetContext";
import Metadata from "../components/Metadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PetProvider>
      <Metadata
        title={"Busca Cuidadores de Mascotas en Argentina | SomosBigo"}
        description={
          "Encuentra cuidadores de mascotas en Argentina con SomosBigo. Busca servicios de alojamiento, guardería, visitas a domicilio y paseos para tu mascota."
        }
      />
      <SearchProvider>{children}</SearchProvider>
    </PetProvider>
  );
}
