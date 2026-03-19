"use client";
import React from "react";
import Metadata from "../components/Metadata";
import { ChatsProvider } from "./context/ChatsContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Metadata
        title={"Gestiona tus Servicios de Cuidado de Mascotas | SomosBigo"}
        description={
          "Administra tus servicios de cuidado de mascotas en SomosBigo. Organiza reservas, actualiza disponibilidad y brinda una excelente experiencia a tus clientes."
        }
      />
      <ChatsProvider>{children}</ChatsProvider>
    </>
  );
}
