import Divider from "@/app/components/Divider";
import React from "react";

interface CardModal {
  header?: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export default function CardModal({ header, children, footer }: CardModal) {
  return (
    <div className="z-10 w-11/12 md:w-2/3 lg:w-1/2 bg-white rounded-lg px-6 py-8 md:p-8 flex flex-col gap-4">
      {header && (
        <>
          {header}
          <Divider />
        </>
      )}
      {children}
      <Divider />
      {footer}
    </div>
  );
}
