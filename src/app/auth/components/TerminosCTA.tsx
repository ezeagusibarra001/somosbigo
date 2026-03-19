import Link from "next/link";
import React from "react";

export default function TerminosCTA() {
  return (
    <div className="text-xs text-center">
      Al iniciar sesión o registrarme, acepto los{" "}
      <Link
        className="text-blue underline"
        href="/terminos-y-condiciones"
        locale={false}
        target="_blank"
      >
        Términos y Condiciones{" "}
      </Link>
      de somosbigo.com, confirmo que tengo 18 años o más y doy mi consentimiento
      para recibir comunicaciones por correo electrónico.
    </div>
  );
}
