import Link from "next/link";
import React from "react";

export default function Landing() {
  return (
    <div className="flex flex-col gap-2 p-12 items-center text-center justify-center min-h-screen bg-cream">
      <img
        src="/logos/logo_desc-dark.png"
        alt="somosbigo"
        className="w-auto h-32 mb-4"
      />
      <h1 className="text-4xl font-bold text-primary-800 mb-2">
        Nuestro sitio web está actualmente en mantenimiento.
      </h1>
      <p className="text-xl text-black">
        Volveremos pronto para ofrecerte los mejores servicios para mascotas.
      </p>
      <Link
        className="bg-primary-500 px-2 py-1 rounded-md text-white text-xl font-bold"
        href={`https://wa.me/5491160569271`}
      >
        Contactanos
      </Link>
    </div>
  );
}
