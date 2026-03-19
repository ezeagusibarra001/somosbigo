import React, { useEffect, useState } from "react";
import Image from "next/image";
import SomosBigoLogo from "@/../public/img/iso_lila.png";
import Icon from "./Icon";

export default function OfflineScreen() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 3000);
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center min-h-screen bg-white text-black font-bold">
        <Image
          src={SomosBigoLogo}
          priority
          alt="SomosBigo Logo"
          className="bg-white mx-auto rounded-full animate-bounce"
          width={200}
        />
      </div>
    );
  }

  return typeof window !== "undefined" ? (
    <div className="w-screen h-screen bg-white text-white flex justify-center items-center p-4">
      <div className="flex flex-col gap-4 mx-4 items-center justify-center">
        <p className="text-2xl text-primary-500 font-semibold mb-4">
          Oops! Algo salio mal...
        </p>
        <div className="w-16">
          <Icon name="caca" />
        </div>
        <p className="text-xl text-left font-semibold font-bold text-black">
          Intenta lo siguiente:
        </p>
        <ul className="text-lg text-left text-black list-disc list-inside">
          <li>Verifica tu conexión a Internet.</li>
          <li>Comprueba si otros dispositivos están conectados.</li>
          <li>Reinicia tu dispositivo.</li>
          <li>Contacta a tu proveedor de Internet si el problema persiste.</li>
        </ul>
        <button
          className="mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg"
          onClick={() => window.location.reload()}
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  ) : null;
}
