import React from "react";

export default function ContainerBorder({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-grey-200 pb-2 flex flex-col gap-1">
      {children}
    </div>
  );
}
