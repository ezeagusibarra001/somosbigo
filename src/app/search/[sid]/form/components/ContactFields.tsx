import React from "react";
import TextField from "@/app/components/TextField";
import { SearchForm } from "@/types/services.types";

interface ContactFields {
  updateForm: (name: string, value: any) => void;
  form: SearchForm;
}

export default function ContactFields({ updateForm, form }: ContactFields) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xl text-primary-800 font-medium">Contacto</h3>
      <TextField
        value={form.name || ""}
        onChange={(event) => {
          updateForm("name", event.target.value);
        }}
        placeholder="Juan Perez"
        label="Tu nombre completo"
      />
      <TextField
        value={form.phone || ""}
        onChange={(event) => {
          updateForm("phone", event.target.value);
        }}
        label="Tu número celular"
        placeholder="+54 9 11 2233 4455"
        type="number"
      />
      <p className="text-grey">
        Por este medio, el cuidador se comunicará contigo.
      </p>
      <TextField
        value={form.emergencyPhone || ""}
        onChange={(event) => {
          updateForm("emergencyPhone", event.target.value);
        }}
        placeholder="+54 9 11 2233 4455"
        label="Contacto de emergencia"
        type="number"
      />
      <p className="text-grey">
        En caso de que no podamos contactarte a tu número celular.
      </p>
    </div>
  );
}
