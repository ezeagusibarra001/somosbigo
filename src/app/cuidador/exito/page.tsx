import React from "react";
import PerfilCompleto from "@/app/cuidador/exito/views/PerfilCompleto";

export const metadata = {
  title: "Perfil de Cuidador Creado Exitosamente | SomosBigo",
  description:
    "Tu perfil de cuidador en SomosBigo se ha creado con éxito. Empieza a ofrecer servicios de cuidado de mascotas y conecta con dueños en Argentina.",
};

export default function Exito() {
  return (
    <div className="h-full p-24 flex items-center justify-center">
      <PerfilCompleto />
    </div>
  );
}
