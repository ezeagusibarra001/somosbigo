import Connect from "@/app/components/Connect";
import React from "react";

export default function PerfilCompleto() {
  return (
    <div className="flex flex-col gap-4 items-center text-center">
      <div>
        <p className="text-primary-500 font-bold text-4xl pb-2">
          ¡Felicitaciones!
        </p>
        <p className="text-primary-800 text-xl">
          Tu perfil está siendo revisado.
        </p>
      </div>
      <p className="text-primary-800 text-xl font-bold">
        ¿Cómo sigue el proceso?
      </p>
      <div className="w-4/5 mx-auto flex flex-col gap-2">
        <p className="text-primary-800 text-sm font-normal">
          SomosBigo estará validando tu información y en las próximas 48 horas
          hábiles te dará de alta como cuidador.
        </p>
        <p className="text-primary-800 text-sm font-normal">
          En caso de que necesitemos saber un poco más de ti, te estaremos
          contactando vía email o WhatsApp.
        </p>
      </div>
      <div className="w-1/3">
        <Connect
          type="secondary"
          size="mini"
          text={"ir al inicio"}
          href={"/"}
        />
      </div>
    </div>
  );
}
