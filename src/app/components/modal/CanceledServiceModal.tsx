import React from "react";
import Divider from "../Divider";
import Button from "../Button";
import Modal from "../Modal";

interface CancelledServiceModal {
  open: boolean;
  setOpen: (open: boolean) => void;
  name: string;
}

export default function CancelledServiceModal({
  open,
  setOpen,
  name,
}: CancelledServiceModal) {
  return (
    <Modal width="2xl" open={open} setOpen={setOpen} noButton={true}>
      <div className="flex flex-col gap-4 p-4">
        <p className="text-primary-800 font-regular text-xl font-bold">
          {name} te ha cancelado el servicio
        </p>
        <Divider />
        <p className="font-regular text-grey-500">
          <p>Estamos aquí para ayudarte.</p>
          Lamentamos informarte que tu servicio ha sido cancelado. Si necesitas
          ayuda o tienes alguna pregunta, no dudes en contactarnos. ¿Cómo te
          gustaría continuar?
        </p>
        <Divider />
        <div className="flex flex-col md:flex-row gap-4 md:w-80 md:ml-auto">
          <Button
            text={"Cancelar"}
            onClick={() => setOpen(false)}
            variant="secondary"
          />
          <Button text={"Buscar nuevo cuidador"} />
        </div>
      </div>
    </Modal>
  );
}
