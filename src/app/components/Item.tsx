import React from "react";

interface Item {
  label: string;
  children: React.ReactNode;
  optional?: boolean;
}

export default function Item({ label, children, optional }: Item) {
  return (
    <div className={"flex flex-col gap-2"}>
      <label className="text-black font-regular">{label}</label>
      {children}
      {optional && <p className="text-grey-500 font-regular">Opcional</p>}
    </div>
  );
}
