import React, { ReactNode } from "react";

interface CardTitle {
  icon: ReactNode;
  title: String;
}

export default function CardTitle({ icon, title }: CardTitle) {
  return (
    <div className="md:flex hidden text-primary-800">
      <div className="h-6 w-6 mr-2">{icon}</div>
      <p className="font-regular text-base pt-0.5">{title}</p>
    </div>
  );
}
