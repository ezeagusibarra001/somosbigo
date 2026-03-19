"use client";
import Button from "@/app/components/Button";
import Metadata from "@/app/components/Metadata";
import { useIsMobile } from "@/hooks/useIsMobile";
import { PetInProgress } from "@/types/pets.types";
import React, { useContext, useEffect, useState } from "react";
import FormStep1 from "./components/FormStep1";
import FormStep2 from "./components/FormStep2";
import Back from "@/app/components/Back";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { convertToISO8601 } from "@/utils/app/dates";
import { api } from "@/config/axios.config";
import toast from "react-hot-toast";
import { secondStepArray } from "./schemas/schemas";
import { usePets } from "../context/PetContext";
import SuccessModal from "@/app/components/modal/SuccessModal";
import { uploadFileToServer } from "@/utils/app/images";

export default function Agregar() {
  const router = useRouter();
  const params = useSearchParams();
  const paramQrId = params?.get("qrId");
  const route = params?.get("route");
  const sid = params?.get("sid");
  const { userData } = useContext(AuthContext);
  const isMobile = useIsMobile();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [openAdded, setOpenAdded] = useState(false);
  const [pet, setPet] = useState<PetInProgress>();

  const [qrId, setQrId] = useState(paramQrId || "");
  const { getPets, handleValidation, errors } = usePets();

  useEffect(() => {
    if (!pet) return;
    handleValidation(pet);
  }, [pet]);

  const handleChange = (changes: Partial<PetInProgress>) => {
    setPet((prevPet) => ({ ...prevPet, ...changes }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (!userData) {
        return;
      }
      const petData = { ...pet };
      petData.birthday = convertToISO8601(petData.birthday as string);
      petData.image = await uploadFileToServer(pet?.image);
      const petRes = await api.post("/pets", petData);
      const petId = petRes.data.resource.id;
      if (!!qrId) {
        await api.put(`/qr/${qrId}`, {
          petId: petId,
        });
      }
      await getPets();
      setOpenAdded(!route);
      if (!!qrId && !!paramQrId) {
        router.push(`/qr-pets/${qrId}/exito?petId=${petId}`);
      }
      if (!!route) {
        router.push(sid ? `${route}&sid=${sid}` : route);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const buttonOptionsMap = {
    add: {
      text: "+ Agregar mascota",
      disabled: Object.keys(errors).length > 0 || loading,
      onClick: handleSubmit,
    },
    step1: {
      text: "Continuar",
      disabled:
        Object.keys(errors).filter((e) => !secondStepArray.includes(e)).length >
          0 || loading,
      onClick: () => setStep(2),
    },
  };
  const buttonOptionKey: () => keyof typeof buttonOptionsMap = () => {
    if (step === 2 || !isMobile) return "add";
    return "step1";
  };

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (step != 1) setStep(1);

    if (route) {
      router.push(sid ? `${route}&sid=${sid}` : route);
    } else {
      router.back();
    }
  };

  return (
    <div>
      <Metadata
        title={"Agrega y Asocia tu Mascota Rápidamente | SomosBigo"}
        description={
          "Agrega tu mascota en SomosBigo. Regístrate y accede a alojamiento, guardería, visitas y paseos. Encuentra cuidadores confiables en Argentina. ¡Hazlo ahora!"
        }
      />
      <div className="min-h-[calc(100vh-6rem)] bg-background py-8 md:px-16 flex flex-col gap-4 md:gap-8">
        <div className="px-8 md:px-0">
          <Back handleBack={handleBack} />
        </div>
        <div className="w-full h-full bg-white p-8 rounded-2xl flex flex-col gap-8">
          {(step === 1 || !isMobile) && (
            <FormStep1
              pet={pet}
              handleChange={handleChange}
              qrId={qrId}
              setQrId={setQrId}
              errors={errors}
              title={"Registra a tu mascota"}
              subtitle={
                "Necesitamos conocer algunos detalles importantes sobre ella."
              }
              imgButton={"Agregar imagen"}
            />
          )}
          {(step === 2 || !isMobile) && (
            <FormStep2 pet={pet} handleChange={handleChange} errors={errors} />
          )}
          <div className="grid grid-cols-4 gap-8">
            <div className="md:col-start-2 col-span-4 md:col-span-3">
              <Button
                disabled={buttonOptionsMap[buttonOptionKey()].disabled}
                isLoading={loading}
                text={buttonOptionsMap[buttonOptionKey()].text}
                onClick={buttonOptionsMap[buttonOptionKey()].onClick}
              />
            </div>
          </div>
        </div>
      </div>
      <SuccessModal
        openAdded={openAdded}
        setOpenAdded={setOpenAdded}
        img={"dog"}
        title={"Tu mascota ha sido registrada de manera exitosa"}
        subtitle={
          "Podrás visualizar a tu mascota en la sección 'Mis Mascotas'."
        }
        button={{
          href: "/mis-mascotas",
          text: "Ir a mis mascotas",
        }}
      />
    </div>
  );
}
