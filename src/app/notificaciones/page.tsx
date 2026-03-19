"use client";
import React, { useContext, useEffect, useState } from "react";
import Filter from "./components/Filter";
import NotificationList from "./components/NotificationList";
import {
  Notification,
  NotificationType,
  NotificationVariant,
} from "./types/notificaciones.types";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import Paginator from "../components/Paginator";
import Metadata from "../components/Metadata";

export default function Notificaciones() {
  const { userData, getUnreadNotifications } = useContext(AuthContext);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const PAGE_LIMIT = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedType, setSelectedType] = useState<NotificationType>(
    NotificationType.All
  );

  const getNotifications = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        limit: PAGE_LIMIT.toString(),
        page: currentPage.toString(),
      });

      if (
        ![NotificationType.All, NotificationType.Unread].includes(selectedType)
      ) {
        queryParams.append("type", selectedType);
      }

      if (selectedType === NotificationType.Unread) {
        queryParams.append("read", "false");
      }

      const { data } = await api.get(
        `/notifications?${queryParams.toString()}`
      );
      await getUnreadNotifications();
      setTotalPages(Math.max(1, Math.ceil(data.resource.count / PAGE_LIMIT)));
      setNotifications(data.resource.rows);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const readAllNotifications = async () => {
    setLoading(true);
    await api.put("/notifications", {
      ids: notifications.map((notification) => {
        if (notification.id === "basic-info") return;
        return notification.id;
      }),
    });
    setCurrentPage(1);
    setLoading(false);
    await getNotifications();
  };

  //id == 'basic-info' => no se actualiza el read

  useEffect(() => {
    if (userData) {
      getNotifications();
    }
  }, [userData, currentPage, selectedType]);

  useEffect(() => {
    return () => {
      setCurrentPage(1);
      setNotifications([]);
    };
  }, []);

  return (
    <div className="flex flex-col items-center max-w-3xl m-auto min-h-screen p-4 sm:p-8">
      <Metadata
        title={"Tus Notificaciones en SomosBigo | Cuidadores de Mascotas"}
        description={
          "Revisa tus notificaciones en SomosBigo y mantente al día con actualizaciones sobre reservas, mensajes y servicios de cuidado de mascotas en Argentina."
        }
      />
      <Filter
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        readAllNotifications={readAllNotifications}
      />
      <NotificationList loading={loading} notifications={notifications} />
      <Paginator
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </div>
  );
}
