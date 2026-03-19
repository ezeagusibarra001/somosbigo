import { classNames } from "@/utils/app/className";
import {
  ArrowRightStartOnRectangleIcon,
  CalendarIcon,
  ChatBubbleLeftIcon,
  InformationCircleIcon,
  StarIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

const getBaseTemplate = (
  icon: React.ReactNode,
  text: string,
  className?: string
) => (
  <div className={classNames("flex items-center gap-2", className)}>
    {icon}
    <span className="w-11/12 text-xs md:text-sm">{text}</span>
  </div>
);

// Configuración de los íconos y textos
export const VARIANT_BUTTON_MAP = {
  info: getBaseTemplate(
    <CalendarIcon className="h-5 w-5" />,
    "Información del servicio"
  ),
  chat: getBaseTemplate(<ChatBubbleLeftIcon className="h-5 w-5" />, "Chat"),
  contact: getBaseTemplate(
    <UserIcon className="h-5 w-5" />,
    "Ir a perfil del cuidador"
  ),
  support: getBaseTemplate(
    <InformationCircleIcon className="h-5 w-5" />,
    "Contactar al soporte"
  ),
  cancel: getBaseTemplate(
    <ArrowRightStartOnRectangleIcon className="h-5 w-5" />,
    "Cancelar servicio",
    "text-red-500"
  ),
  star: getBaseTemplate(<StarIcon className="h-5 w-5" />, "Calificar servicio"),
};
