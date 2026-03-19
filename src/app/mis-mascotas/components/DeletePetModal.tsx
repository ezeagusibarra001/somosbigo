import Button from "@/app/components/Button";
import Modal from "@/app/components/Modal";
import { useState } from "react";

interface DeletePetModalProps {
  openDelete: boolean;
  setOpenDelete: (value: boolean) => void;
  handleConfirm: () => void;
}

export default function DeletedPetModal({
  openDelete,
  setOpenDelete,
  handleConfirm,
}: DeletePetModalProps) {
  return (
    <>
      <Modal open={openDelete} setOpen={setOpenDelete} noButton>
        <div className="flex flex-col gap-4 p-6 rounded-2xl ">
          <h2 className="font-bold text-2xl text-center text-primary-800">
            ¿Seguro que quieres eliminar tu a tu mascota?
          </h2>
          <p className="font-regular text-center">
            Si decides eliminar a tu mascota, toda la información sobre ella se
            eliminará permanentemente. ¿Estás seguro de que deseas continuar?
          </p>
          {/* TO DO: agregar el linkTo al componente Button como esta hecho en empresas*/}
          <Button text="Confirmar" onClick={handleConfirm} />
          <Button
            text="Cerrar"
            color="white"
            className="font-bold underline"
            onClick={() => setOpenDelete(false)}
          />
        </div>
      </Modal>
    </>
  );
}
