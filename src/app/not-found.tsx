import Link from "next/link";
import React from "react";
import Icon from "@/app/components/Icon";

export const metadata = {
  title: "Página no encontrada en SomosBigo. Inténtalo de nuevo, por favor.",
  description:
    "¡Página no encontrada en SomosBigo! Explora alojamiento, guardería, visitas y paseos en línea para tu mascota.",
};

export default function NotFound() {
  return (
    <div className="h-[calc(100vh-10rem)] text-primary-800 flex flex-col gap-6 justify-center items-center">
      <h2 className="text-grey pt-10">ERROR #404</h2>
      <p className="text-2xl">Mmm... Algo huele mal.</p>
      <div className="w-16">
        <Icon name="caca" />
      </div>
      <p>La pantalla que buscas no está disponible.</p>
      <Link href="/" className="p-3 rounded-full bg-primary-500 text-white">
        {" "}
        Ir al Inicio
      </Link>
    </div>
  );
}
