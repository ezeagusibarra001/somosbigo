import React, { useState } from "react";
import Modal from "../Modal";
import Divider from "../Divider";
import Button from "../Button";
import toast from "react-hot-toast";
import ConfirmedModal from "./ConfirmedModal";
import { useChats } from "@/app/chats/context/ChatsContext";
import { OrderStatus } from "@/types/orders.types";

interface ConfirmedServiceModal {
  open: boolean;
  setOpen: (open: boolean) => void;
  orderId: string;
  callback?: () => void;
}

export default function ConfirmedServiceModal({
  open,
  setOpen,
  orderId,
  callback,
}: ConfirmedServiceModal) {
  const [loading, setLoading] = useState(false);
  const [openDone, setOpenDone] = useState(false);
  const { updateOrder } = useChats();
  const handleAcceptService = async () => {
    try {
      setLoading(true);
      await updateOrder(orderId, OrderStatus.PENDING);
      setOpenDone(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  const handleContinue = async () => {
    try {
      // await refreshOrdenes();
      callback && callback();
    } catch (error) {
      console.error(error);
    } finally {
      setOpenDone(false);
    }
  };

  return (
    <>
      <Modal width="2xl" open={open} setOpen={setOpen} noButton={true}>
        <div className="flex flex-col gap-4 p-4">
          <p className="text-primary-800 font-regular font-bold text-xl">
            ¿Seguro que quieres aceptar el servicio?
          </p>
          <Divider />
          <p className="font-regular text-grey-500">
            Estás a punto de aceptar este servicio. Por favor, asegúrate de que
            estás disponible para cumplir con los requisitos del servicio
            solicitado. Una vez aceptado, se notificará al dueño de la mascota y
            quedará el pago pendiente.
          </p>
          <Divider />
          <div className="flex flex-col w-full md:flex-row gap-4 md:w-72 md:ml-auto">
            <div className="md:w-1/3">
              <Button
                text={"Cancelar"}
                onClick={() => setOpen(false)}
                variant="secondary"
              />
            </div>
            <div className="md:w-2/3">
              <Button
                isLoading={loading}
                onClick={handleAcceptService}
                text={"Aceptar servicio"}
                disabled={loading}
              />
            </div>
          </div>
        </div>
      </Modal>
      <div>
        <ConfirmedModal
          title={"El servicio ha sido aceptado"}
          body={
            "Has aceptado el servicio solicitado. Ahora, el dueño de la mascota debe realizar el pago para confirmar la reserva. Recibirás una notificación una vez que el pago haya sido completado."
          }
          open={openDone}
          setOpen={setOpenDone}
          buttonFunc={handleContinue}
        />
      </div>
    </>
  );
}
