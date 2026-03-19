import Dropdown from "@/app/components/Dropdown";
import { useApp } from "@/context/AppContext";
import React from "react";

export default function VisitasQty() {
  const { form, setForm } = useApp();
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xl text-primary-800 font-medium">
        ¿Cuanta(s) veces al día?
      </h3>
      <Dropdown
        options={[
          {
            label: "1 vez al día",
            value: "1",
          },
          {
            label: "2 veces al día",
            value: "2",
          },
          {
            label: "3 veces al día",
            value: "3",
          },
        ]}
        onChange={(value) => setForm({ ...form, howMany: value || "" })}
        value={form.howMany || ""}
      />
      <p className="text-green text-sm">
        Las visitas son de máximo una (1) hora.
      </p>
    </div>
  );
}
