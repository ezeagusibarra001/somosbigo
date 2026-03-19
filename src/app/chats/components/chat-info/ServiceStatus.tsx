import Icon from "@/app/components/Icon";
import { OrderStatus } from "@/types/orders.types";
import { classNames } from "@/utils/app/className";
import {
  ArrowUturnLeftIcon,
  BanknotesIcon,
  CheckIcon,
  ClockIcon,
  DocumentTextIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  HandThumbDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { HandThumbUpIcon } from "@heroicons/react/24/solid";
import React from "react";

interface ServiceStatus {
  status: OrderStatus;
  noText?: boolean;
}

export const baseClass = "h-5 w-5 text-white rounded-full p-1";

export const STATUS_MAP: Record<
  OrderStatus,
  { icon: JSX.Element; text: string; detail: string }
> = {
  [OrderStatus.APPROVED]: {
    icon: (
      <HandThumbUpIcon className={classNames(baseClass, "bg-supporting-4")} />
    ),
    text: "Aceptado",
    detail: "Solicitud paga por el dueño. Coordinación de detalles.",
  },
  [OrderStatus.PENDING]: {
    icon: (
      <BanknotesIcon className={classNames(baseClass, "bg-supporting-5")} />
    ),
    text: "Pendiente de pago",
    detail:
      "Solicitud aceptada por el cuidador. A la espera del pago del dueño.",
  },
  [OrderStatus.DECLINED]: {
    icon: (
      <HandThumbDownIcon className={classNames(baseClass, "bg-supporting-3")} />
    ),
    text: "Rechazado",
    detail: "Solicitud rechazada por el cuidador. Notificación al dueño.",
  },
  [OrderStatus.END]: {
    icon: <CheckIcon className={classNames(baseClass, "bg-supporting-4")} />,
    text: "Finalizado",
    detail: "Servicio completado. A la espera de comentarios y calificación.",
  },
  [OrderStatus.CANCELLED]: {
    icon: <XMarkIcon className={classNames(baseClass, "bg-red-500")} />,
    text: "Cancelado",
    detail:
      "Solicitud cancelada por el cuidador o el dueño. Se notificará a la otra parte.",
  },
  [OrderStatus.INTERVIEW]: {
    icon: (
      <div className={classNames(baseClass, "bg-primary-500")}>
        <Icon name="interview" className="stroke-white" />
      </div>
    ),
    text: "Solicitud realizada",
    detail: "A la espera de respuesta del cuidador.",
  },
  [OrderStatus.IN_PROCESS]: {
    icon: (
      <div className={classNames(baseClass, "bg-hue-700")}>
        <Icon name="spinner" className="fill-white" />
      </div>
    ),
    text: "En progreso",
    detail: "Servicio iniciado. Actualizaciones durante el servicio.",
  },
  [OrderStatus.EXPIRED]: {
    icon: (
      <div className={classNames(baseClass, "bg-red-700")}>
        <Icon name="expired" className="stroke-white" />
      </div>
    ),
    text: "Vencido",
    detail:
      "Solicitud sin respuesta por el cuidador. Notificación al cuidador.",
  },
  [OrderStatus.REJECTED]: {
    icon: (
      <ExclamationTriangleIcon
        className={classNames(baseClass, "bg-yellow-500")}
      />
    ),
    text: "Pago rechazado",
    detail: "El pago fue rechazado. Vuelve a intentarlo.",
  },
  [OrderStatus.UN_PAID]: {
    icon: (
      <DocumentTextIcon className={classNames(baseClass, "bg-indigo-400")} />
    ),
    text: "En procesamiento",
    detail:
      "El pago al cuidador se encuentra en proceso. No es necesaria ninguna acción adicional.",
  },
  [OrderStatus.REFUNDED]: {
    icon: (
      <ArrowUturnLeftIcon className={classNames(baseClass, "bg-emerald-700")} />
    ),
    text: "Reembolsado",
    detail: "El pago fue reembolsado. Solicitud cancelada.",
  },
  [OrderStatus.INACTIVE]: {
    icon: (
      <ExclamationCircleIcon className={classNames(baseClass, "bg-gray-500")} />
    ),
    text: "Inactivo",
    detail:
      "La solicitud está inactiva. Puede reactivarse al reenviar la solicitud.",
  },
  [OrderStatus.TOBEREFUNDED]: {
    icon: <ClockIcon className={classNames(baseClass, "bg-sky-600")} />,
    text: "En espera de resolución",
    detail: "Procesamiento de cancelación en curso.",
  },
};

export default function ServiceStatus({ status, noText }: ServiceStatus) {
  if (STATUS_MAP[status]) {
    return (
      <div className="flex gap-1 items-center">
        {STATUS_MAP[status].icon}
        {!noText && <p className="text-xs">{STATUS_MAP[status].text}</p>}
      </div>
    );
  }
  return <p className="text-supporting-3 text-xs">Error</p>;
}
