import React, { useContext, useMemo, useState } from "react";
import CardTitle from "@/app/chats/components/chat-info/detail-card/CardTitle";
import CardSubtitle from "@/app/chats/components/chat-info/detail-card/CardSubtitle";
import Icon from "@/app/components/Icon";
import {
  CurrencyDollarIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { formatCurrency } from "@/utils/app/money";
import { OrderDetail } from "@/types/orderDetail.type";
import Skeleton from "@/app/components/Skeleton";
import { servicesMap } from "@/constants/Cuidadores";
import { IconName } from "@/types/icon.types";
import { AuthContext } from "@/context/AuthContext";
import Modal from "@/app/components/Modal";
import {
  SERVICE_FEE_PERCENTAGE,
  SERVICE_FEE_RATE,
  getKeeperPlan,
  getKeeperCommissionPercentage,
  calculateKeeperCommission,
  calculateKeeperSavings,
  KEEPER_COMMISSION_PERCENTAGE_STANDARD,
} from "@/utils/app/orders";

interface PriceCard {
  order: OrderDetail | null;
}

export default function PriceCard({ order }: PriceCard) {
  const { userData } = useContext(AuthContext);
  const isClient = userData?.id === order?.profile.userId;
  const [showMpInfoModal, setShowMpInfoModal] = useState(false);

  const keeperPlan = useMemo(() => {
    return getKeeperPlan(order?.order.keeperHasMercadoPagoLinked);
  }, [order?.order.keeperHasMercadoPagoLinked]);

  const keeperCommissionPercentage = useMemo(() => {
    return getKeeperCommissionPercentage(keeperPlan);
  }, [keeperPlan]);

  const keeperSavings = useMemo(() => {
    if (!order) return 0;
    return calculateKeeperSavings(order.price.realPrice, keeperPlan);
  }, [order, keeperPlan]);

  const getTotalPrice = (order: OrderDetail) => {
    return isClient
      ? +order.price.paidPrice
      : +order.price.realPrice -
          calculateKeeperCommission(+order.price.realPrice, keeperPlan);
  };

  if (!order) {
    return <Skeleton count={4} />;
  }
  return (
    <div className="flex flex-col gap-4">
      <CardSubtitle
        icon={
          <Icon
            name={
              servicesMap[
                order.serviceInfo.petServiceId as keyof typeof servicesMap
              ].icon as IconName
            }
          />
        }
        subtitle={`Precio por ${order.price.activity}`}
        content={
          <div className="flex justify-between md:pl-8 mt-2">
            <p className="font-bold">
              {formatCurrency(order.price.servicePriceOfKeeper)} x{" "}
              {order.price.daysMultiplier} {order.price.activity}
            </p>
            <p>{formatCurrency(order.price.subtotal)}</p>
          </div>
        }
      />
      <div className="md:pl-8 py-4 gap-3 border-y border-background font-regular">
        <div className="flex justify-between pb-3">
          <p>Subtotal:</p>
          <p>{formatCurrency(order.price.subtotal)}</p>
        </div>
        {!isClient && (
          <div className="flex justify-between text-grey-500 font-regular">
            <p>Comisión {keeperCommissionPercentage}%: </p>
            <p>
              -{" "}
              {formatCurrency(
                calculateKeeperCommission(order.price.realPrice, keeperPlan)
              )}
            </p>
          </div>
        )}
        {!isClient && keeperPlan === "marketplace" && keeperSavings > 0 && (
          <button
            onClick={() => setShowMpInfoModal(true)}
            className="flex justify-between items-center w-full text-green-600 font-regular mt-2 bg-green-50 hover:bg-green-100 transition-colors p-2 rounded-lg cursor-pointer"
          >
            <span className="flex items-center gap-2">
              Ahorro
              <InformationCircleIcon className="w-5 h-5" />
            </span>
            <span>+ {formatCurrency(keeperSavings)}</span>
          </button>
        )}
        {isClient && (
          <div className="flex justify-between text-grey-500 font-regular">
            <p>Tarifa de servicio: </p>
            <p>+ {formatCurrency(order.price.realPrice * SERVICE_FEE_RATE)}</p>
          </div>
        )}
        {isClient &&
          order.price.subtotal - order.price.total > 0 &&
          !!order.price.discount && (
            <div className="flex justify-between text-grey-500 font-regular">
              <p>Descuento: {order.price.discount.code}</p>
              <p>- {formatCurrency(order.price.discount.amountDiscounted)}</p>
            </div>
          )}
      </div>
      <div className="flex justify-between md:pl-8 font-bold">
        <p>Total:</p>
        <p>{formatCurrency(getTotalPrice(order))}</p>
      </div>

      {/* Modal informativo sobre comisión de MercadoPago */}
      <Modal open={showMpInfoModal} setOpen={setShowMpInfoModal}>
        <div className="flex flex-col gap-4 p-4">
          <h3 className="text-lg font-bold text-grey-700">
            Beneficio por vincular MercadoPago
          </h3>
          <div className="flex flex-col gap-4 text-grey-500">
            <p>
              Al vincular tu cuenta de MercadoPago, tu comisión de SomosBigo se
              reduce del{" "}
              <span className="font-bold">
                {KEEPER_COMMISSION_PERCENTAGE_STANDARD}%
              </span>{" "}
              al{" "}
              <span className="font-bold text-green-600">
                {keeperCommissionPercentage}%
              </span>
              .
            </p>
            <p>
              En esta orden, estás ahorrando{" "}
              <span className="font-bold text-green-600">
                {formatCurrency(keeperSavings)}
              </span>
              .
            </p>
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <span className="font-bold">Importante:</span> Este ahorro no
                incluye la comisión que MercadoPago cobra por procesar el pago.
                Esa comisión depende de la configuración de tu cuenta de
                MercadoPago y del medio de pago que elija el cliente.
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
