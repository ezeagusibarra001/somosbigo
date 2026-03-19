import Button from "@/app/components/Button";
import Divider from "@/app/components/Divider";
import Modal from "@/app/components/Modal";
import React, { useEffect, useState } from "react";

interface HiringModal {
  callBack: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function HiringModal({ callBack, open, setOpen }: HiringModal) {
  const [hiringModalState, setHiringModalState] = useState(true);
  const [cooldown, setCooldown] = useState(6);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  useEffect(() => {
    const hiringModal = sessionStorage.getItem("hiringModal");
    setHiringModalState(hiringModal === "true");
    sessionStorage.setItem("hiringModal", "true");

    if (open) {
      setIsButtonDisabled(true);
      setCooldown(5);
      const interval = setInterval(() => {
        setCooldown((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setIsButtonDisabled(false);
          }
          return prev - 1;
        });
      }, 1000);
    }
  }, [open]);

  return (
    <Modal
      width="2xl"
      open={!hiringModalState && open}
      setOpen={() => {
        if (!isButtonDisabled) setOpen(false);
      }}
      noButton={true}
    >
      <div className="md:p-8 flex flex-col gap-4 font-regular">
        <p className="text-primary-800 font-regular text-xl w-11/12">
          Descubre los beneficios de contratar a través de SomosBigo 😊
        </p>
        <Divider />
        <p>Al hacerlo, te aseguras de estos beneficios:</p>

        <ul className="list-disc flex flex-col gap-4 pl-4">
          <li>
            Ofrecemos asistencia continua tanto a cuidadores como a dueños de
            mascotas, asegurando que cualquier pregunta o problema sea resuelto
            de inmediato.
          </li>
          <li>
            Ofrecemos políticas de reembolso y compensación en caso de la
            cancelación del servicio.
          </li>
          <li>
            Facilitamos un sistema de evaluaciones y comentarios, permitiendo a
            los usuarios compartir sus experiencias y mejorar continuamente
            nuestros servicios.
          </li>
        </ul>
        <Divider />
        <div className="flex flex-col md:flex-row gap-4 md:w-52 md:ml-auto">
          <Button
            text={isButtonDisabled ? `Espera ${cooldown}s` : "Continuar"}
            onClick={callBack}
            disabled={isButtonDisabled} // Botón deshabilitado hasta que termine el cooldown
          />
        </div>
      </div>
    </Modal>
  );
}
