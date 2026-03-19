"use client";
import Connect from "@/app/components/Connect";
import Metadata from "@/app/components/Metadata";
import { api } from "@/config/axios.config";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import PurchaseSuccess from "../entrevista/components/PurchaseSuccess";
import PurchaseApproved from "../entrevista/components/PurchaseApproved";
import { getFirstAndLastDate } from "@/utils/app/dates";

const SERVICES_ID = {
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": "Alojamiento",
  "efa184fa-cb98-4009-8ada-83c678224ffd": "Guardería de día",
  "803083d9-d5b8-4479-999f-18b608d78db4": "Paseos",
  "1402682d-73d8-4c88-af7b-e15903c0679b": "Cuidado a domicilio",
};

export interface OrderApproved {
  nroOrden: number;
  serviceName: string;
  paidPrice: string;
  pets: { name: string; image: string }[];
  startDate: string;
  endDate: string;
}

export default function Exitoso() {
  const params = useSearchParams();
  const [order, setOrder] = useState<OrderApproved | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const oid = params.get("external_reference");
  const getOrder = async () => {
    try {
      if (!oid) {
        setError(true);
        return;
      }
      const { data } = await api.get(`orders/${oid}`);
      const order = data.resource;
      const serviceName =
        SERVICES_ID[order.petServiceId as keyof typeof SERVICES_ID];
      const pets = order.pets.map((pet: any) => ({
        name: pet.name,
        image: pet.image,
      }));
      const dates = getFirstAndLastDate(order.formOrder.selectedDays);
      setOrder({
        nroOrden: order.id,
        serviceName,
        paidPrice: order.paidPrice,
        pets,
        startDate: dates.firstDate,
        endDate: dates.lastDate,
      });
    } catch (error) {
      console.log(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrder();
  }, []);

  return (
    <>
      <Metadata
        title={"Confirmación de Pago Exitoso en SomosBigo"}
        description={
          "Tu pago se ha completado con éxito en SomosBigo. Disfruta de los servicios de cuidado de mascotas reservados y asegura la felicidad de tu mascota."
        }
      />

      <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-left relative overflow-hidden">
        <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
        <PurchaseApproved order={order} loading={loading} error={error} />
      </div>
    </>
  );
}
