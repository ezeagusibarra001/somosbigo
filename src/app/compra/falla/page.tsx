import Connect from "@/app/components/Connect";
import Icon from "@/app/components/Icon";
import React from "react";

export const metadata = {
  title: "Problema al pagar en SomosBigo. Por favor, contacta.",
  description:
    "Se ha producido un error al procesar tu pago en SomosBigo. Inténtalo nuevamente más tarde o contacta a nuestro equipo de soporte para recibir ayuda.",
};

export default function Falla() {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6 justify-center items-center text-center">
      <div>
        <p className="text-primary-500 font-bold text-4xl">¡Ups!</p>
        <p className="text-primary-800 text-xl">
          Hubo un error al procesar el pago
        </p>
      </div>
      <div className="h-52 bg-no-repeat bg-contain bg-center">
        <Icon name="caca" />
      </div>
      <p className="text-primary-800 text-xl font-bold">¿Que puedo hacer?</p>
      <div className="w-4/5 mx-auto">
        <p className="text-primary-800 text-sm font-normal">
          Vuelve a contratar el servicio e intenta procesar el pago nuevamente
        </p>
        <p className="text-primary-800 text-sm font-normal">
          Puedes intentar con otro medio de pago diferente al que usaste
          recientemente.
        </p>
      </div>
      <div className="w-1/2">
        <Connect target="_self" href="/" text="Volver a contratar" />
      </div>
    </div>
  );
}
