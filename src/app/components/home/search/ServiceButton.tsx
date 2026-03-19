import { IconName } from "@/types/icon.types";
import React from "react";
import Icon from "../../Icon";

interface ServiceCardProps {
  icon: IconName;
  text: string;
  active: boolean;
  callback: () => void;
  disabled?: boolean;
}

export default function ServiceButton({
  icon,
  text,
  active,
  callback,
  disabled = false,
}: ServiceCardProps) {
  const border = active
    ? "border-primary-500 bg-primary-500/10 stroke-primary-500 text-primary-500"
    : "border-background-stroke stroke-grey-400 text-grey-400";

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  return (
    <div
      data-testid={`${icon}-btn`}
      className={`flex flex-col justify-center items-center border ${border} ${disabledStyles} rounded-lg p-2 w-full h-24 transition-all duration-300 ease-in-out`}
      onClick={!disabled ? callback : undefined}
    >
      <input
        type="radio"
        value={text}
        checked={active}
        className="sr-only select-none"
        readOnly
        name="petType"
        disabled={disabled}
      />
      <div className="h-8 w-8">
        <Icon
          name={icon}
          className={`${border} transition-all duration-300 ease-in-out`}
        />
      </div>
      <div className="text-center font-regular text-xs sm:text-sm pt-2 md:text-base">
        {text}
      </div>
    </div>
  );
}
