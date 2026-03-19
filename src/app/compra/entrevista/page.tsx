"use client";
import React, { useContext } from "react";
import PurchaseSuccess from "./components/PurchaseSuccess";
import { useRouter, useSearchParams } from "next/navigation";
import Metadata from "@/app/components/Metadata";
import { AuthContext } from "@/context/AuthContext";
import Modal from "@/app/components/Modal";
import Col from "@/app/components/Col";
import Button from "@/app/components/Button";

export default function Entrevista() {
  const router = useRouter();
  const { userData } = useContext(AuthContext);
  const searchParams = useSearchParams();
  const kidName = searchParams.get("kidName") || "el cuidador";
  const oid = searchParams.get("oid");
  const route = "/chats";
  const cta = `Hablar con ${kidName}`;

  return (
    <>
      <Metadata
        title={"Entrevista pendiente en SomosBigo"}
        description={
          "Tu entrevista ha sido generada con exito! Nuestro equipo se pondra en contacto con usted en le brevedad."
        }
      />
      <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-left relative overflow-hidden">
        <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
        <PurchaseSuccess name={kidName} route={route} />
      </div>
      <Modal open={!userData?.verifiedPhone} setOpen={() => {}} noButton>
        <Col>
          <h3 className="text-primary-800 font-bold text-center text-xl pt-4">
            Verifica tu número de teléfono
          </h3>
          <p className="text-grey-500 font-regular text-center">
            Para asegurarte de recibir notificaciones cuando el cuidador te
            envíe un mensaje por el chat, verifica tu número de teléfono.
          </p>
          <Button
            text="Verificar ahora"
            onClick={() => router.push(`/verify-wpp?cta=${cta}&route=${route}`)}
          />
        </Col>
      </Modal>
    </>
  );
}
