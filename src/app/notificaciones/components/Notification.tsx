import React from "react";
import {
  BellIcon,
  ClockIcon,
  EnvelopeIcon,
  HandThumbDownIcon,
  InformationCircleIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import NotificationItem from "./NotificationItem";
import {
  NotificationVariant,
  NotificationItemProps,
} from "../types/notificaciones.types";

const ICONS = {
  [NotificationVariant.Rejected]: (
    <div className="flex bg-hue-300 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <HandThumbDownIcon className="text-white h-4 w-4" />
    </div>
  ),
  [NotificationVariant.Expired]: (
    <div className="flex bg-hue-300 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <ClockIcon className="text-white h-4 w-4" />
    </div>
  ),
  [NotificationVariant.New]: (
    <div className="flex bg-hue-500 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <InformationCircleIcon className="text-white h-4 w-4" />
    </div>
  ),
  [NotificationVariant.Chat]: (
    <div className="flex bg-hue-200 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <EnvelopeIcon className="text-white h-4 w-4" />
    </div>
  ),
  [NotificationVariant.Rating]: (
    <div className="flex bg-hue-100 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <StarIcon className="text-white h-4 w-4" />
    </div>
  ),
  [NotificationVariant.Info]: (
    <div className="flex bg-hue-900 rounded-full aspect-square w-8 h-8 justify-center items-center mr-4">
      <BellIcon className="text-white h-4 w-4" />
    </div>
  ),
};

export default function Notification({
  id,
  title,
  subtitle,
  date,
  variant,
  isRead,
  hasDivider,
  button,
}: NotificationItemProps) {
  const icon = ICONS[variant];
  return (
    <NotificationItem
      id={id}
      title={title}
      subtitle={subtitle}
      date={date}
      icon={icon}
      isRead={isRead}
      hasDivider={hasDivider}
      button={button}
    />
  );
}
