import { classNames } from "@/utils/app/className";
import React from "react";

interface CardWrapper {
  children: React.ReactNode;
  className?: string;
}

export default function CardWrapper({
  children,
  className = "p-4",
}: CardWrapper) {
  return (
    <div
      className={classNames(
        className,
        "bg-white rounded-lg md:border flex flex-col gap-2 h-full border-background-stroke relative"
      )}
    >
      {children}
    </div>
  );
}
