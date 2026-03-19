import React from "react";
import NotificationComponent from "./Notification";
import { Notification } from "../types/notificaciones.types";
import Skeleton from "@/app/components/Skeleton";
import Col from "@/app/components/Col";

interface NotificationListProps {
  notifications: Notification[];
  loading: boolean;
}

export default function NotificationList({
  notifications,
  loading,
}: NotificationListProps) {
  return (
    <div className="bg-white border border-background-stroke w-full rounded-sm mt-4">
      {!loading &&
        notifications.map((notification, index) => (
          <NotificationComponent
            key={index}
            {...notification}
            hasDivider={index !== notifications.length - 1}
          />
        ))}

      {!loading && notifications.length === 0 && (
        <div className="flex items-center justify-center h-40">
          <p className="text-lg text-text-primary">No hay notificaciones</p>
        </div>
      )}
      {loading && (
        <Col>
          <Skeleton count={5} noDots />
        </Col>
      )}
    </div>
  );
}
