"use client";
import React, { useState } from "react";
import InfoCard from "../components/InfoCard";

import toast from "react-hot-toast";
import { useIsMobile } from "@/hooks/useIsMobile";
import http from "@/config/axios.config";
import { object, string } from "zod";
import Image10 from "@/../public/img/empresas/image10.png";
import Image from "next/image";
import Metadata from "@/app/components/Metadata";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

const schema = object({
  name: string(),
  company: string(),
  phone: string(),
  employees: string(),
  email: string().email(),
});

const FORM_DATA = {
  title: "Completá los siguientes datos",
  name: "Nombre",
  companyName: "Nombre de la empresa",
  phone: "Teléfono",
  employees: "Cantidad de empleados",
  email: "Correo electrónico corporativo",
  button: "Enviar formulario",
};

const SENDED_FORM_TEXT = {
  title: "¡El formulario ha sido enviado!",
  description:
    "Hemos recibido tu información correctamente y en la brevedad nos pondremos en contacto contigo para enviarte un presupuesto personalizado.",
  button: "Volver al inicio",
};

export default function Contacto() {
  const isMobile = useIsMobile();
  const [hasSendedForm, setHasSendedForm] = useState<boolean>(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    employees: "",
    email: "",
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmitForm = async (e: any) => {
    try {
      e.preventDefault();
      const validatedData = schema.parse(form);
      toast.loading("Enviando...");
      await http.post("/api/save-sheet?sheet=empresas", validatedData);
      toast.dismiss();
      setHasSendedForm(true);
    } catch (error) {
      console.error(error);
      toast.dismiss();
      toast.error("Formulario incorrecto. Revise los campos.");
    }
  };

  return (
    <>
      <Metadata
        title={"Contacta a Cuidadores de Mascotas para tu Negocio | SomosBigo"}
        description={
          "Encuentra los mejores cuidadores en SomosBigo. Conecta con profesionales que ofrecen alojamiento, guardería, visitas y paseos para tu mascota."
        }
      />
      <div className="sm:h-[calc(100vh-96px)] flex flex-col">
        <div className="bg-cream p-8 h-full flex justify-center items-center">
          <div className="bg-white rounded-2xl flex flex-col p-4 items-center text-center w-full md:w-4/5">
            {hasSendedForm ? (
              <InfoCard
                title={SENDED_FORM_TEXT.title}
                description={SENDED_FORM_TEXT.description}
                button={SENDED_FORM_TEXT.button}
                hasShadow={false}
              />
            ) : (
              <div className="w-full flex gap-5">
                <form className="w-full flex flex-col justify-center items-center">
                  <p className="text-2xl font-semibold font-regular mb-4">
                    {FORM_DATA.title}
                  </p>
                  <div className="w-full gap-4 flex flex-col">
                    <Input
                      onChange={(e) => handleChange("name", e.target.value)}
                      value={form.name}
                      placeholder={FORM_DATA.name}
                      borderRadius="rounded-lg"
                    />
                    <Input
                      onChange={(e) => handleChange("company", e.target.value)}
                      value={form.company}
                      placeholder={FORM_DATA.companyName}
                      borderRadius="rounded-lg"
                    />
                    <Input
                      onChange={(e) => handleChange("phone", e.target.value)}
                      value={form.phone}
                      placeholder={FORM_DATA.phone}
                      borderRadius="rounded-lg"
                      type="number"
                    />
                    <Input
                      onChange={(e) =>
                        handleChange("employees", e.target.value)
                      }
                      value={form.employees}
                      placeholder={FORM_DATA.employees}
                      borderRadius="rounded-lg"
                      type="number"
                    />
                    <Input
                      onChange={(e) => handleChange("email", e.target.value)}
                      value={form.email}
                      placeholder={FORM_DATA.email}
                      borderRadius="rounded-lg"
                    />
                    <Button
                      text="Enviar formulario"
                      disabled={
                        form.company === "" ||
                        form.email === "" ||
                        form.employees === "" ||
                        form.name === "" ||
                        form.phone === ""
                      }
                      onClick={handleSubmitForm}
                    />
                  </div>
                </form>
                {!isMobile && (
                  <div className="w-[34rem]">
                    <Image src={Image10} alt="form-image" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
