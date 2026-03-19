import { IconName } from "@/types/icon.types";
import React from "react";
import Icon from "@/app/components/Icon";

interface ServiceCardProps {
  icon: IconName;
  text: string;
  active: boolean;
  callback: () => void;
}

export default function ServiceCard({
  icon,
  text,
  active,
  callback,
}: ServiceCardProps) {
  const border = active
    ? "border-primary-500 bg-primary-500 stroke-white text-white"
    : "border-primary-500 stroke-primary-500";

  return (
    <div
      className={`cursor-pointer flex flex-col justify-center items-center border-2 ${border} rounded-lg p-2 w-full h-24`}
      onClick={callback}
    >
      <input
        type="radio"
        value={text}
        checked={active}
        className="sr-only select-none"
        readOnly
        name="petType"
      />
      <div className="h-8">
        <Icon name={icon} className={`${border}`} />
      </div>
      <div className="text-center text-sm">{text}</div>
    </div>
  );
}
