import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import React from "react";

interface Dates {
  checkin: string;
  checkout: string;
  serviceInfo: string;
}

export default function Dates({ checkin, checkout, serviceInfo }: Dates) {
  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="font-regular text-black pb-2">Fecha:</h3>
      <div className="flex gap-2">
        <CalendarDaysIcon className="w-6 h-6" />
        <div className="text-grey-500 text-base font-regular">
          <p>
            {checkin} al {checkout}
          </p>
          <p>{serviceInfo}</p>
        </div>
      </div>
    </div>
  );
}
