"use client";
import BrandBanner from "@/app/components/brand/BrandBanner";
import Button from "@/app/components/Button";
import Divider from "@/app/components/Divider";
import Metadata from "@/app/components/Metadata";
import { usePets } from "@/app/mis-mascotas/context/PetContext";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function QRPetsExito() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { pets } = usePets();

  const petId = searchParams?.get("petId");
  const pet = pets.find((p) => p.id === petId);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-center relative overflow-hidden">
      <Metadata
        title={"Mascota Agregada Exitosamente | SomosBigo"}
        description={
          "Tu mascota ha sido agregada exitosamente en SomosBigo. Ahora puedes gestionar sus servicios de cuidado, alojamiento y paseos de forma fácil y segura."
        }
      />
      <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
      <div className="z-10 w-11/12 md:w-2/3 lg:w-1/2 bg-white rounded-lg p-8 flex flex-col gap-4">
        <h3 className="text-primary-800 font-bold text-2xl">
          Tu mascota ha sido registrada de manera exitosa
        </h3>
        <p className="text-grey-500 font-regular text-center">
          Podrás visualizar a tu mascota en la sección “Mis Mascotas”.
        </p>
        <Divider />
        <Button
          text={"Ir a mis mascotas"}
          onClick={() => router.push("/mis-mascotas")}
        />
        <Button
          text={"Volver al inicio"}
          variant="secondary"
          onClick={() => router.push("/")}
        />
        <Divider />
        <BrandBanner brand={pet?.qr?.brand} />
      </div>
    </div>
  );
}
