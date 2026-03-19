import Button from "@/app/components/Button";
import Checkbox from "@/app/components/Checkbox";
import Item from "@/app/components/Item";
import Modal from "@/app/components/Modal";
import TextArea from "@/app/components/TextArea";
import React, { useState } from "react";

interface ConfirmationModal {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCoordinar: (message: string) => Promise<void>;
  loading: boolean;
  alsoPublish: boolean;
  setAlsoPublish: React.Dispatch<React.SetStateAction<boolean>>;
  info: {
    petServiceId: string;
  };
}

export default function ConfirmationModal({
  open,
  setOpen,
  handleCoordinar,
  loading,
  alsoPublish,
  setAlsoPublish,
  info,
}: ConfirmationModal) {
  const [message, setMessage] = useState<string>("");

  return (
    <Modal open={open} setOpen={setOpen} noButton>
      <div className="py-2 flex flex-col gap-3">
        <h5 className="w-4/5 font-bold text-xl text-primary-800 pb-2">
          Estás a punto de enviar una solicitud gratuita de servicio. ¿Deseás
          continuar?
        </h5>

        <div className="border-y border-gray-200 text-grey-500 font-regular py-4">
          Enviar esta solicitud es gratis y te permitirá contactar al cuidador
          para coordinar detalles. Revisa toda la información para asegurarte de
          que es correcta.
        </div>

        <Checkbox
          label={
            "También publicar esta solicitud para que otros cuidadores puedan postularse"
          }
          onChange={setAlsoPublish}
          checked={alsoPublish}
        />

        {alsoPublish && (
          <Item label="Escribe un mensaje para los cuidadores" optional>
            <TextArea
              placeholder="Ej: Mi mascota es muy activa y necesita salir a pasear 3 veces al día"
              onChange={(e) => setMessage(e.target.value)}
              value={message}
            />
          </Item>
        )}

        <div className="ml-auto flex gap-2 pt-6">
          <div className="w-24">
            <Button
              onClick={() => setOpen(false)}
              variant="secondary"
              text={"Volver"}
            />
          </div>
          <div className="w-24">
            <Button
              onClick={() => handleCoordinar(message)}
              text={"Enviar"}
              isLoading={loading}
              disabled={loading}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}
