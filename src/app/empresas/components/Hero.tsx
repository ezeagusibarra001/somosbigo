import Image from "next/image";

import { useIsMobile } from "@/hooks/useIsMobile";
import Button from "@/app/empresas/components/Button";

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <div className="mx-auto w-full flex md:h-[calc(100vh-80px)]">
      {/* Texto */}
      <div className="mx-auto w-full flex flex-col gap-8 p-6 lg:p-32 lg:pr-20 xl:p-56 xl:pr-32 md:w-1/2">
        <div className="h-full flex flex-col gap-8 justify-center">
          <div className="flex flex-col justify-center">
            <Image
              src="/logos/logo_desc-dark.png"
              alt="shape"
              className="max-w-full md:w-2/5 pb-4"
              width={120}
              height={91}
            />
            <h1 className="text-primary-800 text-3xl md:text-4xl font-regular">
              para empresas
            </h1>
          </div>
          <p className="text-primary-800 text-xl font-light">
            Brindale a tu equipo acceso a beneficios exclusivos en nuestros
            servicios de alojamiento, visitas, guardería y paseos.{" "}
            <span className="font-bold">
              ¡Haz de la vida de tus empleados (y sus mascotas) más cómoda y
              feliz!
            </span>
          </p>
          <Button text="Consúltanos" linkTo="/empresas/contact" />
        </div>
      </div>

      {/* Images */}
      {!isMobile && (
        <div className="mx-auto flex gap-8 md:pl-0 relative w-1/2">
          <div className="h-full w-[100%] items-center flex">
            <Image
              className="z-10 h-full w-auto mx-auto p-4"
              src="/img/empresas/heroImage.png"
              alt="background"
              width={500}
              height={500}
            />
          </div>
        </div>
      )}
    </div>
  );
}
