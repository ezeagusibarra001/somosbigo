import { classNames } from "@/utils/app/className";
import React from "react";

interface Item {
  label: string;
  children: React.ReactNode;
  optional?: boolean;
  className?: string;
}

export default function Item({
  label,
  children,
  optional = false,
  className,
}: Item) {
  return (
    <div className={classNames("flex flex-col gap-2", className)}>
      <label className="text-black sm:text-lg md:text-xl font-regular">
        {label}
      </label>
      {children}
      {optional && <p className="text-grey-500 font-regular">Opcional</p>}
    </div>
  );
}
