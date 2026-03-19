import { useIsMobile } from "@/hooks/useIsMobile";
import Image from "next/image";
import Mascota1Desktop from "@/../public/Vectores/empresas/mascota1desktop.svg";

interface Props {
  image: string;
  title: string;
  text: string;
  buttonText?: string;
  inverted?: boolean;
}

export default function PetCard({
  image,
  title,
  text,
  buttonText,
  inverted = false,
}: Props) {
  const isMobile = useIsMobile();

  return (
    <div className="flex-none w-full px-6 sm:px-10 md:px-24 lg:px-48">
      <div
        className={
          isMobile
            ? "flex-none w-full h-full bg-white rounded-2xl p-4"
            : "bg-white flex items-center justify-center rounded-2xl p-8 gap-7"
        }
        style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.4)" }}
      >
        {(!inverted || isMobile) && (
          <div className="mb-4">
            <Image
              src={image}
              className={`${
                isMobile ? "w-full h-full" : "w-64"
              } rounded-2xl object-cover`}
              alt="card-image"
              priority={image === Mascota1Desktop}
            />
          </div>
        )}
        <div className="sm:w-4/5">
          <div className="text-2xl font-semibold font-regular mb-4">
            {title}
          </div>
          <div className="font-light mb-4">{text}</div>
          <div className="font-light text-sm text-end underline">
            {buttonText}
          </div>
        </div>
        {inverted && !isMobile && (
          <div className="mb-4">
            <Image
              src={image}
              className={`${
                isMobile ? "w-full h-full" : "w-64"
              } rounded-2xl object-cover`}
              alt="card-image"
            />
          </div>
        )}
      </div>
    </div>
  );
}
