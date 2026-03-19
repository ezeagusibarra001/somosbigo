import { OrderStatus } from "@/types/orders.types";

export const clientMessages: Record<
  OrderStatus,
  { informative: string; actionable?: string }
> = {
  [OrderStatus.INTERVIEW]: {
    informative:
      "El cuidador necesita aceptar o rechazar tu solicitud primero. Puedes hablar sobre detalles específicos del cuidado mientras tanto.",
    actionable: "¿Deseas aceptar y pagar el servicio?",
  },
  [OrderStatus.PENDING]: {
    informative:
      "Tu solicitud está pendiente. Realiza el pago para confirmar tu reserva.",
    actionable: "¿Quieres realizar el pago ahora?",
  },
  [OrderStatus.DECLINED]: {
    informative:
      "Tu solicitud ha sido declinada por el cuidador. Busca un nuevo cuidador para tu mascota.",
    actionable: "¿Deseas buscar un nuevo cuidador?",
  },
  [OrderStatus.EXPIRED]: {
    informative:
      "Tu solicitud ha expirado. Reenvíala para que el cuidador pueda revisarla nuevamente.",
    actionable: "¿Quieres reenviar la solicitud?",
  },
  [OrderStatus.CANCELLED]: {
    informative:
      "Tu solicitud ha sido cancelada. Puedes buscar otro cuidador disponible.",
    actionable: "¿Deseas buscar un nuevo cuidador?",
  },
  [OrderStatus.INACTIVE]: {
    informative:
      "Tu solicitud está inactiva. Reactivala para poder realizar el pago.",
    actionable: "¿Quieres reactivar la solicitud?",
  },
  [OrderStatus.APPROVED]: {
    informative:
      "Tu solicitud ha sido abonada correctamente. Coordina los detalle con el cuidador.",
  },
  [OrderStatus.IN_PROCESS]: {
    informative:
      "Tu solicitud está en proceso. El cuidador está trabajando en ella.",
  },
  [OrderStatus.REFUNDED]: {
    informative:
      "Tu solicitud ha sido reembolsada. El monto se ha devuelto a tu cuenta.",
  },
  [OrderStatus.UN_PAID]: {
    informative:
      "La solicitud ha finalizado. No necesitas hacer nada más. ¡Gracias por confiar en nosotros!",
    actionable: "",
  },
  [OrderStatus.TOBEREFUNDED]: {
    informative:
      "Tu solicitud está en proceso de reembolso. Pronto recibirás el monto en tu cuenta.",
  },
  [OrderStatus.END]: {
    informative:
      "Tu servicio ha finalizado. Comparte tu experiencia calificando al cuidador.",
    actionable: "¿Qué tal te pareció el servicio?",
  },
  [OrderStatus.REJECTED]: {
    informative:
      "El pago de tu solicitud ha sido rechazado. Vuelve a intentar realizar el pago.",
    actionable: "¿Quieres intentar nuevamente?",
  },
};

export const keeperMessages: Record<
  OrderStatus,
  { informative: string; actionable?: string }
> = {
  [OrderStatus.INTERVIEW]: {
    informative: "La solicitud debe ser aceptada y abonada por el cliente.",
    actionable: "¿Deseas aceptar esta solicitud?",
  },
  [OrderStatus.PENDING]: {
    informative: "Espera a que el cliente realice el pago.",
  },
  [OrderStatus.REJECTED]: {
    informative:
      "El pago de la solicitud ha sido rechazado. Espera a que el cliente realice el pago.",
  },
  [OrderStatus.EXPIRED]: {
    informative: "La solicitud ha expirado. Revisa otras pendientes.",
  },
  [OrderStatus.CANCELLED]: {
    informative: "Tu solicitud ha sido cancelada.",
  },
  [OrderStatus.INACTIVE]: {
    informative:
      "La solicitud está inactiva. Espera a que el cliente realice el pago.",
  },
  [OrderStatus.APPROVED]: {
    informative:
      "El cliente ha abonado la solicitud. ¡Comienza a trabajar en ella!",
  },
  [OrderStatus.IN_PROCESS]: {
    informative: "Estás trabajando en la solicitud. ¡Sigue adelante!",
  },
  [OrderStatus.REFUNDED]: {
    informative:
      "La solicitud ha sido reembolsada. El monto sera devuelto al cliente.",
  },
  [OrderStatus.UN_PAID]: {
    informative:
      "El servicio ha finalizado. Pronto recibirás el pago en tu billetera.",
  },
  [OrderStatus.TOBEREFUNDED]: {
    informative:
      "La solicitud está en proceso de reembolso. El monto se devolverá pronto.",
  },
  [OrderStatus.END]: {
    informative:
      "El servicio ha finalizado. Agradece al cliente por su confianza.",
    actionable: "",
  },
  [OrderStatus.DECLINED]: {
    informative: "Has rechazado una solicitud. Revisa otras pendientes.",
  },
};
