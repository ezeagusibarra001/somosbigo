import Button from "@/app/components/Button";
import Modal from "@/app/components/Modal";
import SuccessModal from "@/app/components/modal/SuccessModal";
import Slider from "@/app/components/Slider";
import { useIsMobile } from "@/hooks/useIsMobile";
import { classNames } from "@/utils/app/className";
import { MapPinIcon, StarIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import { useKeeper } from "../../context/KeeperContext";

interface RegisterCard {
  name: string;
  lastname: string;
  city: string;
  country: string;
  description: string;
  servicesNumber: string;
  rating: string;
  imgProfile: string;
  images: string[];
}

export default function RegisterCard({
  name,
  lastname,
  city,
  country,
  description,
  servicesNumber,
  rating,
  imgProfile,
  images,
}: RegisterCard) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [openAdded, setOpenAdded] = useState(false);
  const { setActiveTab } = useKeeper();

  return (
    <div>
      <div className="bg-white mx-0 md:m-auto text-pretty font-base p-4 rounded-lg max-w-5xl">
        <div className="grid grid-flow-row gap-2 md:grid-flow-col md:grid-cols-2 p-4 border-background-stroke border rounded-lg">
          <div className="md:col-start-2 md:grid md:grid-cols-2 md:grid-rows-2 gap-2 ">
            {images.slice(0, 3).map((i, index) => (
              <div
                key={`${i}, ${index}`}
                className={classNames(
                  index > 0 && isMobile ? "hidden" : "",
                  "w-full min-h-32 max-h-32 md:max-h-48 md:aspect-square"
                )}
              >
                <img
                  src={i}
                  alt="img"
                  className="object-cover h-32 w-full md:h-full rounded-lg"
                />
              </div>
            ))}
            {images.length >= 4 && (
              <div className="relative w-full min-h-32 md:max-h-48 md:aspect-square hidden md:block">
                <img
                  src={images[3]}
                  alt="img"
                  className="object-cover w-full h-full rounded-lg"
                />
                {images.length > 4 && (
                  <button
                    onClick={() => setOpen(true)}
                    className="bg-black h-full w-full absolute inset-0 flex items-center justify-center rounded-lg bg-opacity-50 text-opacity-100"
                  >
                    <p className="absolute top-20 text-white underline">
                      Ver mas fotos
                    </p>
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="grid grid-flow-row gap-2">
            <img
              src={imgProfile}
              className="object-center max-h-14 md:max-h-32 aspect-square rounded-full"
            />
            <p className="font-bold text-lg">
              {name} {lastname}
            </p>
            <p className="flex font-regular">
              <MapPinIcon className="max-h-5 max-w-4" />
              {city}, {country}
            </p>
            <div className="flex flex-row">
              <p className="font-light">{rating}</p>
              <StarIcon className="max-h-4" />
              <li className="list-disc font-light ml-2 md:ml-4">
                {servicesNumber} servicios brindados
              </li>
            </div>
            <p className="font-light text-grey-500 truncate max-w-xs">
              {description}
            </p>
            <button className="bg-background text-gray-500 px-6 py-4 rounded-lg font-bold">
              Contactar a {name}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 pt-4">
          <div className="md:col-span-1">
            <Button
              text={"Editar perfil"}
              variant="secondary"
              onClick={() => setActiveTab(0)}
            />
          </div>
          <div className="md:col-span-2">
            <Button
              text={"Finalizar registro"}
              onClick={() => setOpenAdded(true)}
            />
          </div>
        </div>
      </div>
      <div>
        <Modal width="2xl" open={open} setOpen={setOpen}>
          <div>
            <Slider
              slides={images.map((i) => (
                <div key={i} className="w-full h-1/2">
                  <img
                    src={i}
                    alt="img"
                    className="object-cover h-96 w-full rounded-lg"
                  />
                </div>
              ))}
              hasImages={true}
            />
          </div>
        </Modal>
        <SuccessModal
          openAdded={openAdded}
          setOpenAdded={setOpenAdded}
          img={"dog"}
          title={"¡Felicitaciones, haz completado tu registro!"}
          subtitle={
            "Tu perfil como cuidador ha sido enviado correctamente y está en proceso de revisión. Este proceso puede demorar hasta 72 horas hábiles. Nos pondremos en contacto contigo a la brevedad para informarte sobre el estado de tu solicitud."
          }
          button={{
            href: "/",
            text: "Continuar",
          }}
        />
      </div>
    </div>
  );
}
