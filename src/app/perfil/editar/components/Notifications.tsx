import Toggler from "@/app/components/Toggler";
import Container from "@/app/cuidador/perfil/components/Container";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { NotificationKey } from "@/types/api.types";
import React, { useContext } from "react";
import toast from "react-hot-toast";

export default function Notifications() {
  const { userData, getUserData } = useContext(AuthContext);
  const handleUpdateNotifications = async (
    value: boolean,
    key: NotificationKey
  ) => {
    try {
      toast.loading("Actualizando notificaciones...");
      await api.put("/user-settings", {
        key,
        value: value.toString(),
      });
      await getUserData();
      toast.dismiss();
      toast.success("Notificaciones actualizadas correctamente");
    } catch (error) {
      console.error(error);
      toast.dismiss();
    }
  };

  return (
    <Container
      isLoading={false}
      title={"Ajusta tus notificaciones"}
      subtitle={"Activa o desactiva las mismas"}
    >
      <div className="flex flex-col gap-6 pb-8">
        <h3 className="text-lg">
          Elegi el medio por el cual queres recibir notificaciones:
        </h3>
        <Toggler
          onChange={async (value) => {
            await handleUpdateNotifications(value, "notification-email");
          }}
          title={"Recibir notificaciones por email"}
          value={
            userData?.settings?.find((s) => s.key === "notification-email")
              ?.value === "true"
          }
        />
        <Toggler
          onChange={async (value) => {
            await handleUpdateNotifications(value, "notification-whatsapp");
          }}
          title={"Recibir notificaciones por Whatsapp"}
          value={
            userData?.settings?.find((s) => s.key === "notification-whatsapp")
              ?.value === "true"
          }
        />
      </div>
    </Container>
  );
}
