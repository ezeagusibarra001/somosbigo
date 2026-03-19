import MultipleDatesInput from "@/app/components/MultipleDatesInput";
import { useSearch } from "@/app/search/context/SearchContext";
import { SERVICES } from "@/constants/Services";
import { useApp } from "@/context/AppContext";
import React from "react";

export default function MultiDays() {
  const { form, setForm } = useApp();
  const { targetService } = useSearch();
  return (
    targetService?.petServiceId !== SERVICES["alojamiento"] && (
      <>
        <MultipleDatesInput
          label="¿Cuándo te gustaría comenzar con el servicio?"
          dates={form.selectedDays}
          onChange={(dates, checkin, checkout) => {
            setForm({
              ...form,
              selectedDays: dates,
              checkin,
              checkout,
            });
          }}
        />
      </>
    )
  );
}
