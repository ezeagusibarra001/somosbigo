import React, { useState } from "react";
import ConfirmedModal from "./ConfirmedModal";
import Modal from "../Modal";
import Button from "../Button";
import Divider from "../Divider";
import toast from "react-hot-toast";
import RadioButtonsGroup from "../RadioButtonsGroup";
import { OrderStatus } from "@/types/orders.types";
import { useChats } from "@/app/chats/context/ChatsContext";

interface RejectedServiceModal {
  open: boolean;
  setOpen: (open: boolean) => void;
  orderId: string;
  callback?: () => void;
}

export default function RejectedServiceModal({
  open,
  setOpen,
  orderId,
  callback,
}: RejectedServiceModal) {
  const [selectedValue, setSelectedValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDone, setOpenDone] = useState(false);
  const { updateOrder } = useChats();

  const handleRejectService = async () => {
    try {
      setLoading(true);
      await updateOrder(orderId, OrderStatus.DECLINED, selectedValue);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setOpen(false);
      setOpenDone(true);
    }
  };

  const handleContinue = async () => {
    try {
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
            ¿Por qué quieres rechazar tu servicio?
          </p>
          <Divider />
          <p className="font-regular text-grey-500">
            Estás a punto de rechazar este servicio. Si rechazas, el dueño de la
            mascota será notificado y el servicio no será confirmado. ¿Podrías
            proporcionarnos más detalles sobre por qué deseas rechazar el paseo?
            Tu retroalimentación es valiosa para mejorar nuestros servicios.
          </p>
          <RadioButtonsGroup
            name="cancelReason"
            options={[
              {
                label: "Me surgió un imprevisto",
                value: "Me surgió un imprevisto",
              },
              { label: "Otro", value: "Otro" },
            ]}
            selectedValue={selectedValue}
            onChange={(value) => setSelectedValue(value)}
          />
          <Divider />
          <div className="flex flex-col md:flex-row gap-4 md:w-72 md:ml-auto">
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
                onClick={handleRejectService}
                text={"Rechazar servicio"}
                disabled={loading || !selectedValue}
              />
            </div>
          </div>
        </div>
      </Modal>
      <ConfirmedModal
        title={"El servicio ha sido cancelado exitosamente"}
        open={openDone}
        setOpen={setOpenDone}
        body={
          <div>
            La cancelación ha sido registrada y notificada al solicitante.
            Gracias por utilizar{" "}
            <span className="font-bold text-[#4E2B5B]">SomosBigo</span>
          </div>
        }
        buttonFunc={handleContinue}
      />
    </>
  );
}
