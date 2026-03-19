"use client";
import Metadata from "@/app/components/Metadata";
import Loading from "@/app/components/Loading";
import Rate from "@/app/calificar/components/Rate";
import { AuthContext } from "@/context/AuthContext";
import { api } from "@/config/axios.config";
import { useParams, useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Opinion, Order } from "@/types/api.types";
import { OrderStatus } from "@/types/orders.types";

export default function OrderId() {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const { userData, authenticated } = useContext(AuthContext);
  const params = useParams();

  const validateOrderId = async (orden: Order) => {
    try {
      if (!!orden?.opinions) {
        throw new Error("Orden ya calificada");
      }
      if (
        ![
          OrderStatus.APPROVED,
          OrderStatus.IN_PROCESS,
          OrderStatus.UN_PAID,
          OrderStatus.END,
        ].includes(orden?.status as OrderStatus)
      ) {
        throw new Error("La orden no puede ser calificada");
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      router.push("/");
    }
  };
  const getOrden = async () => {
    try {
      const { data } = await api.get(`/orders/${params?.orderId}`);
      if (!data.resource) {
        throw new Error("La orden no existe");
      }
      validateOrderId(data.resource);
      setOrder(data.resource as any);
    } catch (error) {
      console.error(error);
      router.push("/");
    }
  };
  useEffect(() => {
    if (authenticated && userData) {
      getOrden();
    }
  }, [userData, authenticated]);

  const handleSubmit = async (opinion: Opinion) => {
    try {
      setLoading(true);
      const { data } = await api.post("/opinions", {
        ...opinion,
        orderId: params?.orderId,
      });
      if (!data.success) {
        throw new Error();
      }
      toast.success("Muchas gracias!");
      router.push("/");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Metadata
        title={"Califica tu Experiencia con Cuidadores de Mascotas | SomosBigo"}
        description={
          "Comparte tu opinión y califica la experiencia con los cuidadores de mascotas en SomosBigo. Tu feedback es esencial para mejorar el servicio en Argentina."
        }
      />
      <div className="pb-12 min-h-[calc(100vh-7rem)]">
        <Loading isLoading={!order}>
          <Rate
            orden={order as Order}
            onSubmit={(opinion) => handleSubmit(opinion)}
            loading={loading}
          />
        </Loading>
      </div>
    </div>
  );
}
