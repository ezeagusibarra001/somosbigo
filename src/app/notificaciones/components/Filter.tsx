import Dropdown from "@/app/components/Dropdown";
import React from "react";
import { NotificationType } from "../types/notificaciones.types";
import Button from "@/app/components/Button";
import { useIsMobile } from "@/hooks/useIsMobile";
interface FilterProps {
  selectedType: NotificationType;
  setSelectedType: (type: NotificationType) => void;
  readAllNotifications: () => void;
}

export default function Filter({
  selectedType,
  setSelectedType,
  readAllNotifications,
}: FilterProps) {
  const buttons = [
    { label: "Todas", value: NotificationType.All },
    { label: "No leídas", value: NotificationType.Unread },
    { label: "Servicios", value: NotificationType.Services },
    { label: "Mensajes", value: NotificationType.Messages },
    { label: "Informativos", value: NotificationType.Info },
  ];

  const isMobile = useIsMobile();

  return (
    <div className="bg-white flex flex-col gap-5 w-full p-4 border border-background-stroke rounded-sm">
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <p className="text-grey-500 font-bold text-lg">Notificaciones</p>
        <div>
          <Button
            text={"Marcar todas como leídas"}
            variant="secondary"
            size={isMobile ? "normal" : "mini"}
            onClick={readAllNotifications}
          />
        </div>
      </div>
      {/* FILTROS EN DESKTOP */}
      <div className="justify-between font-regular hidden sm:flex">
        {buttons.map((button) => (
          <div
            key={button.value}
            className="relative flex flex-col items-center"
          >
            <button
              className={`underline ${
                selectedType === button.value
                  ? "text-primary-500"
                  : "text-grey-200"
              }`}
              onClick={() => setSelectedType(button.value)}
            >
              {button.label}
            </button>
          </div>
        ))}
      </div>
      {/* FILTROS EN MOBILE */}
      <div className="sm:hidden flex">
        <Dropdown
          rounded="md"
          options={buttons}
          onChange={(value) => setSelectedType(value as NotificationType)}
          value={selectedType}
        />
      </div>
    </div>
  );
}
