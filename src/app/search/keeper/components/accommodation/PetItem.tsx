import Icon from "@/app/components/Icon";
import { IconName } from "@/types/icon.types";
import { classNames } from "@/utils/app/className";
import React from "react";

export default function PetItem({
  type,
  visible,
}: {
  type: "cat" | "sm-dog" | "md-dog" | "lg-dog" | "xl-dog";
  visible: boolean;
}) {
  const PET_ITEM_MAP = {
    cat: {
      icon: "cat-pet",
      text: "Cuida gatos",
      info: "",
    },
    "sm-dog": {
      icon: "sm-dog",
      text: "Pequeños",
      info: "1 a 10kg",
    },
    "md-dog": {
      icon: "md-dog",
      text: "Medianos",
      info: "11 a 25kg",
    },
    "lg-dog": {
      icon: "lg-dog",
      text: "Grandes",
      info: "26 a 44kg",
    },
    "xl-dog": {
      icon: "xl-dog",
      text: "Muy grande",
      info: "45kg o mas",
    },
  };

  return (
    <div
      className={classNames(visible ? "" : "hidden", "flex gap-2 items-center")}
    >
      <div className="w-6 h-6">
        <Icon name={PET_ITEM_MAP[type].icon as IconName} />
      </div>
      <p className="font-light text-sm text-black">{PET_ITEM_MAP[type].text}</p>
      <p className="font-regular text-sm text-grey-500">
        {PET_ITEM_MAP[type].info}
      </p>
    </div>
  );
}
