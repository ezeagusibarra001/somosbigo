"use client";
import http, { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { useParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PetNotFound } from "@/app/mis-mascotas/components/PetNotFound";
import Metadata from "@/app/components/Metadata";
import Back from "@/app/components/Back";
import FormStep1 from "@/app/mis-mascotas/agregar/components/FormStep1";
import FormStep2 from "@/app/mis-mascotas/agregar/components/FormStep2";
import { useIsMobile } from "@/hooks/useIsMobile";
import Button from "@/app/components/Button";
import { PetInProgress } from "@/types/pets.types";
import { convertToISO8601, isoToDdmmyyyy } from "@/utils/app/dates";
import { secondStepArray } from "../../agregar/schemas/schemas";
import Loading from "@/app/components/Loading";
import { usePets } from "../../context/PetContext";
import { uploadFileToServer } from "@/utils/app/images";

export default function EditarMascota() {
  const { userData } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [pet, setPet] = useState<PetInProgress>();
  const params = useParams();
  const pid = params?.id;
  const isMobile = useIsMobile();
  const [step, setStep] = useState(1);
  const [qrId, setQrId] = useState("");
  const [oldQR, setOldQR] = useState("");
  const { errors, handleValidation } = usePets();

  useEffect(() => {
    if (!pet) return;
    handleValidation(pet);
  }, [pet]);

  const getPet = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/pets/${pid}`);
      const newPet = { ...data.resource };
      newPet.birthday = isoToDdmmyyyy(newPet.birthday);
      newPet.phone = parseInt(newPet.phone);
      setQrId(newPet.qr?.qrId || "");
      setOldQR(newPet.qr?.qrId || "");
      setPet(newPet);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQr = async () => {
    if (oldQR !== qrId) {
      await api.put(`/qr/${qrId}`, {
        petId: pid,
      });
    }
  };

  const handleEditar = async () => {
    try {
      setLoading(true);
      if (!pet?.birthday) {
        toast.error("Hay campos obligatorios");
        return;
      }
      const newPet = {
        sex: pet?.sex,
        birthday: convertToISO8601(pet.birthday),
        breed: pet?.breed || null,
        image: pet?.image,
        name: pet?.name,
        petSizeId: pet?.petSizeId,
        petTypeId: pet?.petTypeId,
        phone: pet?.phone?.toString(),
        province: pet?.province,
        locality: pet?.locality,
        food: pet?.food,
        relationWithOtherPeople: pet?.relationWithOtherPeople,
        relationWithOtherPets: pet?.relationWithOtherPets,
        isNeutered: pet?.isNeutered,
        medication: pet?.medication,
        additionalInfo: pet?.additionalInfo,
      };
      newPet.image = await uploadFileToServer(pet?.image);
      const promises = [api.put(`/pets/${pid}`, newPet), handleUpdateQr()];
      await Promise.all(promises);
      await getPet();
      toast.success("Mascota editada!");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPet();
  }, []);

  const handleChange = (changes: Partial<PetInProgress>) => {
    setPet((prevPet) => ({ ...prevPet, ...changes }));
  };

  const buttonOptionsMap = {
    add: {
      text: "Guardar cambios",
      disabled: Object.keys(errors).length > 0 || loading,
      onClick: handleEditar,
    },
    step1: {
      text: "Continuar",
      disabled:
        Object.keys(errors).filter((e) => !secondStepArray.includes(e)).length >
        0,
      onClick: () => setStep(2),
    },
  };
  const buttonOptionKey: () => keyof typeof buttonOptionsMap = () => {
    if (step === 2 || !isMobile) return "add";
    return "step1";
  };

  if (!pet && userData && !loading) {
    return (
      <div>
        <PetNotFound />
      </div>
    );
  }

  return (
    <>
      <Metadata
        title={"Agrega y Asocia tu Mascota Rápidamente | SomosBigo"}
        description={
          "Agrega tu mascota en SomosBigo. Regístrate y accede a alojamiento, guardería, visitas y paseos. Encuentra cuidadores confiables en Argentina. ¡Hazlo ahora!"
        }
      />
      <div className="min-h-[calc(100vh-6rem)] bg-background py-8 md:px-16 flex flex-col gap-4 md:gap-8">
        <div className="px-8 md:px-0">
          <Back />
        </div>
        <Loading isLoading={!pet || loading}>
          <div className="w-full h-full bg-white p-8 rounded-2xl flex flex-col gap-8">
            {(step === 1 || !isMobile) && (
              <FormStep1
                pet={pet}
                handleChange={handleChange}
                qrId={qrId || ""}
                setQrId={setQrId}
                errors={errors}
                isEdit
                title={"Edita el perfil de tu mascota"}
                subtitle={"Actualiza la informacion de tu mascota"}
                imgButton={"Cambiar foto"}
              />
            )}
            {(step === 2 || !isMobile) && (
              <FormStep2
                pet={pet}
                handleChange={handleChange}
                errors={errors}
              />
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
        </Loading>
      </div>
    </>
  );
}
