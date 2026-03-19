import React, { ReactNode } from "react";

interface CardSubtitle {
  icon: ReactNode;
  subtitle: String;
  content: ReactNode;
}

export default function CardSubtitle({
  icon,
  subtitle,
  content,
}: CardSubtitle) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex">
        <div className="h-5 w-5 mr-2 text-primary-500">{icon}</div>
        <p className="text-black font-light">{subtitle}</p>
      </div>
      <div className="font-regular text-base text-black">{content}</div>
    </div>
  );
}
