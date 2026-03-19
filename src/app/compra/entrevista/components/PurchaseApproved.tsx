import React from "react";
import Connect from "@/app/components/Connect";
import Divider from "@/app/components/Divider";
import Icon from "@/app/components/Icon";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import Skeleton from "@/app/components/Skeleton";
import { OrderApproved } from "../../exitoso/page";
import { formatCurrency } from "@/utils/app/money";

interface PurchaseApprovedProps {
  order: OrderApproved | null;
  loading: boolean;
  error: boolean;
}

export default function PurchaseApproved({
  order,
  loading,
  error,
}: PurchaseApprovedProps) {
  return (
    <div className="flex items-center justify-center m-16">
      <CardWrapper className="p-8 max-w-2xl flex flex-col gap-4">
        <div className="flex flex-col justify-center items-center gap-4">
          <div className="w-32 h-32">
            <Icon name="green-tick" />
          </div>
          <p id="approved-payment" className="font-bold text-[#4E2B5B] text-xl">
            ¡Pago confirmado con éxito!
          </p>
        </div>
        {!error && !loading ? (
          <p className="font-regular md:mr-7 text-grey-500">
            Tu pago ha sido registrado exitosamente para la orden{" "}
            <b className="italic font-bold">#{order?.nroOrden}</b>. A
            continuación, te mostramos los detalles de tu reserva:
          </p>
        ) : (
          <p className="font-regular md:mr-7 text-grey-500">
            Tu pago ha sido registrado exitosamente. Hace clic en el botón{" "}
            <b className="italic font-bold">'Ir a Panel de Servicios'</b> para
            ver los detalles de tu reserva.
          </p>
        )}
        {!error && (
          <div className="font-regular md:mr-7 text-grey-500">
            {loading || !order ? (
              <Skeleton count={2} noDots />
            ) : (
              <ul className="flex flex-col gap-1">
                <li>
                  <b className="font-bold">Servicio contratado:</b>{" "}
                  <span id="service-name">{order.serviceName}</span>
                </li>
                <li>
                  <b className="font-bold">Total pagado:</b>{" "}
                  <span id="paid-price">
                    {formatCurrency(parseFloat(order.paidPrice))}
                  </span>
                </li>
                <li className="flex gap-4">
                  <b className="font-bold">Mascotas:</b>
                  <div className="flex gap-4 flex-wrap">
                    {order.pets.map((pet, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className="w-10 h-10 rounded-lg"
                        />
                        <span>{pet.name}</span>
                      </div>
                    ))}
                  </div>
                </li>
                <li>
                  <b className="font-bold">Duración:</b> Desde {order.startDate}{" "}
                  hasta {order.endDate}
                </li>
              </ul>
            )}
          </div>
        )}
        <Divider />
        <div className="flex flex-col md:flex-row md:ml-auto gap-4">
          <div className="md:w-36">
            <Connect
              target="_self"
              text={"Volver al inicio"}
              type="secondary"
              href={"/"}
            />
          </div>
          <div className="md:w-52">
            <Connect target="_self" text={"Ver chats"} href="/chats" />
          </div>
        </div>
      </CardWrapper>
    </div>
  );
}
