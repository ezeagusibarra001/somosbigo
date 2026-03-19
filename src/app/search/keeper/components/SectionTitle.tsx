import React from "react";
import {
  ChatBubbleBottomCenterTextIcon,
  ClockIcon,
  CurrencyDollarIcon,
  HomeIcon,
  ListBulletIcon,
  MapIcon,
} from "@heroicons/react/24/outline";
import Icon from "@/app/components/Icon";
import { classNames } from "@/utils/app/className";

interface SectionTitleProps {
  section?:
    | "prices"
    | "comments"
    | "hours"
    | "about-home"
    | "pets"
    | "map"
    | "default";
  text?: string;
  className?: string;
}

export default function SectionTitle({
  section = "default",
  text,
  className,
}: SectionTitleProps) {
  const SECTION_TITLE_MAP = {
    prices: {
      icon: <CurrencyDollarIcon className="h-6 w-6 mr-2" />,
      text: "Precios",
    },
    comments: {
      icon: <ChatBubbleBottomCenterTextIcon className="h-6 w-6 mr-2" />,
      text: "Comentarios:",
    },
    hours: {
      icon: <ClockIcon className="h-6 w-6 mr-2" />,
      text: "Horarios disponibles",
    },
    "about-home": {
      icon: <HomeIcon className="h-6 w-6 mr-2" />,
      text: "Sobre su hogar",
    },
    pets: {
      icon: (
        <div className="h-6 w-6 mr-2">
          <Icon name="paw" />
        </div>
      ),
      text: "Sus mascotas",
    },
    map: {
      icon: <MapIcon className="h-6 w-6 mr-2" />,
      text: "Mapa:",
    },
    default: {
      icon: <ListBulletIcon className="h-6 w-6 mr-2" />,
      text: text,
    },
  };

  const icon = SECTION_TITLE_MAP[section];

  return (
    <div
      className={classNames(
        "bg-white w-full rounded-lg md:border md:border-background-stroke relative px-4 py-4 flex items-center font-regular text-primary-800",
        className
      )}
    >
      {icon.icon}
      <p>{icon.text}</p>
    </div>
  );
}
