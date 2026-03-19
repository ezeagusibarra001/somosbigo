"use client";
import React, { useState } from "react";
import Divider from "../Divider";
import Button from "../Button";
import Modal from "../Modal";
import { handlePagar } from "@/utils/app/pay";
import { Order } from "@/types/orders.types";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface PayConfirmModal {
  open: boolean;
  setOpen: (open: boolean) => void;
  orderId: string;
}

export default function PayConfirmModal({
  open,
  setOpen,
  orderId,
}: PayConfirmModal) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    try {
      setLoading(true);
      router.push(`/checkout?oid=${orderId}`);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };
  return (
    <Modal width="2xl" open={open} setOpen={setOpen} noButton={true}>
      <div className="flex flex-col gap-4 p-4">
        <p className="text-primary-800 font-regular font-bold text-xl">
          Confirmación de pago de servicio
        </p>
        <Divider />
        <p className="font-regular text-grey-500">
          Estás a punto de realizar el pago para tu servicio. Asegúrate de que
          todos los detalles sean correctos antes de continuar.{" "}
        </p>
        <Divider />
        <div className="flex flex-col md:flex-row gap-4 md:w-1/2 md:ml-auto">
          <Button
            text={"Cancelar"}
            onClick={() => setOpen(false)}
            variant="secondary"
          />
          <Button
            isLoading={loading}
            onClick={handleSubmit}
            text={"Confirmar pago"}
            disabled={loading}
          />
        </div>
      </div>
    </Modal>
  );
}
