import React from "react";
import { obtenerDiasOcupados } from "@/utils/app/dates";
import Places from "@/app/components/Places";
import RangeDateInput from "@/app/components/RangeDateInput";
import MultipleDatesInput from "@/app/components/MultipleDatesInput";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { LocationObject } from "@/types/global.types";
import { useApp } from "@/context/AppContext";

interface LocationNDays {
  selectedService: string;
  withPortal?: boolean;
  direction?: "row" | "col";
}

export default function LocationNDays({
  selectedService,
  withPortal = true,
  direction = "row",
}: LocationNDays) {
  const { form, setForm } = useApp();
  const updateForm = (
    name: string,
    value: string | boolean | LocationObject | null | any[]
  ) => setForm({ ...form, [name]: value });

  const DIRECTION_MAP = {
    row: {
      wrapper: "md:flex-row ",
      container: "md:w-1/2",
    },
    col: {
      wrapper: "",
      container: "w-full",
    },
  };

  return (
    <div
      className={`flex flex-col ${DIRECTION_MAP[direction].wrapper} items-start gap-4`}
    >
      <div className={`w-full ${DIRECTION_MAP[direction].container}`}>
        <Places
          onChange={(address) => updateForm("address", address)}
          value={form.address}
          noDescription
          placeholder={
            <div className="flex gap-2 items-center text-sm">
              <MapPinIcon className="w-4 h-4 text-grey-400" />
              <span className="font-regular text-grey-400">Ubicación</span>
            </div>
          }
          useCurrentLocation
        />
      </div>
      <div className={`w-full ${DIRECTION_MAP[direction].container}`}>
        {selectedService === "/alojamiento" ? (
          <RangeDateInput
            start={form.checkin}
            end={form.checkout}
            withPortal={withPortal}
            onChange={(s, e) => {
              setForm({
                ...form,
                selectedDays: obtenerDiasOcupados(s, e),
                checkin: s,
                checkout: e,
              });
            }}
          />
        ) : (
          <MultipleDatesInput
            onChange={(dates, checkin, checkout) => {
              setForm({
                ...form,
                selectedDays: dates,
                checkin,
                checkout,
              });
            }}
            dates={form.selectedDays}
            withPortal={withPortal}
          />
        )}
      </div>
    </div>
  );
}
