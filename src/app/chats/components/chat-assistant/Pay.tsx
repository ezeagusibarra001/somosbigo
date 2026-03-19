import Button from "@/app/components/Button";
import Divider from "@/app/components/Divider";
import Modal from "@/app/components/Modal";
import PayConfirmModal from "@/app/components/modal/ConfirmPaymentModal";
import { api } from "@/config/axios.config";
import { Order, OrderStatus } from "@/types/orders.types";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface Pay {
  orderId: string;
  text?: string;
  acceptOrder?: boolean;
  keeperId?: string;
}

export default function Pay({
  orderId,
  text = "Pagar",
  acceptOrder,
  keeperId,
}: Pay) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (acceptOrder) {
      setConfirmationOpen(true);
    } else {
      setOpen(true);
    }
  };

  const handleAcceptAndPay = async () => {
    setLoading(true);
    await api.put(`/orders/application`, {
      orderId,
      keeperId,
    });
    router.push(`/checkout?oid=${orderId}`);
    setLoading(false);
  };

  return (
    <>
      <Button
        text={text}
        color="green"
        onClick={handleClick}
        isLoading={loading}
        disabled={loading}
      />
      <PayConfirmModal open={open} setOpen={setOpen} orderId={orderId} />
      <Modal open={confirmationOpen} setOpen={setConfirmationOpen} noButton>
        <div className="flex flex-col gap-4 p-4">
          <p className="text-primary-800 font-regular font-bold text-xl">
            Confirmación de cuidador y pago de servicio
          </p>
          <Divider />
          <p className="font-regular text-grey-500">
            Estás a punto de realizar el pago para tu servicio. Asegúrate de que
            todos los detalles sean correctos antes de continuar.
          </p>
          <Divider />
          <div className="flex flex-col md:flex-row gap-4 md:w-1/2 md:ml-auto">
            <Button
              text={"Cancelar"}
              onClick={() => setConfirmationOpen(false)}
              variant="secondary"
            />
            <Button
              isLoading={loading}
              onClick={handleAcceptAndPay}
              text={"Confirmar pago"}
              disabled={loading}
            />
          </div>
        </div>
      </Modal>
    </>
  );
}
