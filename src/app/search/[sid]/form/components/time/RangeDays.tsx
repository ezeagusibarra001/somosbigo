import DateInput from "@/app/components/DateInput";
import RangeDateInput from "@/app/components/RangeDateInput";
import Row from "@/app/components/Row";
import { useSearch } from "@/app/search/context/SearchContext";
import { SERVICES } from "@/constants/Services";
import { useApp } from "@/context/AppContext";
import { obtenerDiasOcupados } from "@/utils/app/dates";
import React from "react";

export default function RangeDays() {
  const { form, setForm } = useApp();
  const { targetService } = useSearch();
  return (
    targetService?.petServiceId === SERVICES["alojamiento"] && (
      <RangeDateInput
        label="Selecciona las fechas de alojamiento"
        start={form.checkin}
        end={form.checkout}
        withPortal
        onChange={(s, e) => {
          setForm({
            ...form,
            selectedDays: obtenerDiasOcupados(s, e),
            checkin: s,
            checkout: e,
          });
        }}
      />
    )
  );
}
