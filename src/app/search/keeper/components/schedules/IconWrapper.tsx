import React from "react";
import Icon from "@/app/components/Icon";
import { IconName } from "@/types/icon.types";

interface IconWrapperProps {
  iconName: IconName;
}

export default function IconWrapper({ iconName }: IconWrapperProps) {
  return (
    <div className="w-6 h-6 text-primary-800">
      <Icon name={iconName} />
    </div>
  );
}
