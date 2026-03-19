import HourInput from "@/app/components/HourInput";
import { useApp } from "@/context/AppContext";
import {
  isTimeMinus2000,
  isTimePlus0800,
  validateTimeRange,
} from "@/utils/app/hour";
import React from "react";

export default function GuarderiaTime() {
  const { form, setForm } = useApp();
  return (
    <div>
      <h3 className="text-xl text-primary-800 font-medium">¿A qué hora?</h3>
      <p className="text-grey">
        Los horarios aceptados son entre las 08:00 AM y las 08:00 PM.
      </p>
      <div className="flex gap-4 w-full">
        <HourInput
          value={form.hourin || ""}
          label="Entrada"
          onChange={(value) => setForm({ ...form, hourin: value })}
          error={
            !!form.hourin && form.hourin !== "" && !isTimePlus0800(form.hourin)
          }
          errorMessage="Hora invalida. Desde las 08:00 AM"
          placeholder="08:00 AM"
        />
        <HourInput
          value={form.hourout || ""}
          label="Salida"
          onChange={(value) => setForm({ ...form, hourout: value })}
          error={
            ((!!form.hourin &&
              !!form.hourout &&
              !validateTimeRange(form.hourin, form.hourout)) ||
              !isTimeMinus2000(form.hourout || "")) &&
            form.hourout !== ""
          }
          errorMessage="Hora invalida. Hasta las 08:00 PM"
          disabled={form.hourin == ""}
          placeholder="08:00 PM"
        />
      </div>
    </div>
  );
}
