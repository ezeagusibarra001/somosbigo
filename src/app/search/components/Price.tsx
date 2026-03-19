import { formatCurrency } from "@/utils/app/money";
import React from "react";

export default function Price({
  price,
  label,
}: {
  price?: any;
  label?: string;
}) {
  return (
    <div className="flex gap-2 items-center justify-end">
      <p className="text-primary-800 font-light hidden sm:block text-sm">
        {label}
      </p>
      <p className="text-primary-800 font-bold">{formatCurrency(price)}</p>
    </div>
  );
}
