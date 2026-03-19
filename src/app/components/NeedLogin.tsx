import React from "react";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import { QR } from "@/types/qr.types";
import Divider from "./Divider";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import BrandBanner from "./brand/BrandBanner";

interface NeedLogin {
  qid: string;
  qrCode: QR | null;
}

export default function NeedLogin({ qid, qrCode }: NeedLogin) {
  const router = useRouter();
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-center relative overflow-hidden">
      <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
      <div className="z-10 w-11/12 md:w-2/3 lg:w-1/2 bg-white rounded-lg p-8 flex flex-col gap-4">
        <h3 className="text-primary-800 font-bold text-2xl">
          ¡Bienvenido a SomosBigo!
        </h3>
        <p className="text-grey-500 font-regular text-center">
          Para registrar a tu mascota y asignarle su{" "}
          <strong>Medalla QR {qrCode?.brand?.name}</strong> ®, necesitamos que
          te registres en nuestra plataforma.
        </p>
        <Divider />
        <Button
          onClick={() => {
            sessionStorage.setItem("route", `/qr-pets/${qid}`);
            router.push(`/auth?hasRoute=true`);
          }}
          sufixIcon={<EnvelopeIcon className="h-5 w-5" />}
          text={"Crear cuenta"}
        />
        <Divider />
        <div className="flex gap-2 justify-center font-regular">
          <span className="text-primary-800">
            ¿Ya tienes una cuenta en <strong>SomosBigo</strong>?
          </span>
          <button
            className="text-primary-500 underline"
            onClick={() => {
              sessionStorage.setItem("route", `/qr-pets/${qid}`);
              router.push(`/auth?hasRoute=true`);
            }}
          >
            Ingresar ahora.
          </button>
        </div>
        <Divider />
        <BrandBanner brand={qrCode?.brand} />
      </div>
    </div>
  );
}
