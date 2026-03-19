"use client";
import React, { useContext, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { PetNotFound } from "@/app/mis-mascotas/components/PetNotFound";
import { api } from "@/config/axios.config";
import Metadata from "@/app/components/Metadata";
import { Pet } from "@/types/pets.types";
import Loading from "@/app/components/Loading";
import Back from "@/app/components/Back";
import InfoCard from "@/app/mis-mascotas/perfil/components/InfoCard";
import { PET_TYPE_ID } from "@/constants/Services";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { enumSexToString, petSizeToString } from "@/utils/app/pets";
export default function PerfilMascota() {
  const router = useRouter();
  const { userData: user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [pet, setPet] = useState<Pet | null>(null);
  const params = useParams();
  const pid = params?.id;

  const getPet = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/pets/${pid}`);
      setPet(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPet();
  }, []);

  if (!pet && !loading) {
    return (
      <div>
        <PetNotFound />
      </div>
    );
  }
  return (
    <div>
      <Metadata
        title={"Registro de Mascotas en SomosBigo: Cuidadores de Confianza"}
        description={
          "Registra tus mascotas en SomosBigo. Encuentra cuidadores en Argentina para alojamiento, guardería, visitas y paseos. ¡Confía en nosotros!"
        }
      />
      <div>
        <Loading isLoading={loading}>
          <div className="min-h-[calc(100vh-5rem)] flex flex-col gap-6 p-6 items-center bg-background">
            <Back handleBack={() => router.push(`/simple-orders`)} />
            <div className="flex flex-col gap-4 w-full flex-grow">
              <div className="flex flex-col gap-4 bg-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <span className="font-bold text-xl lg:text-4xl text-primary-800 first-letter:capitalize">
                      {pet?.name}
                    </span>
                  </div>
                  <div className="flex gap-4 items-center"></div>
                </div>
              </div>
              <div className="grid lg:grid-cols-4 gap-8 lg:flex-grow min-h-fit lg:min-h-full">
                <div
                  style={{
                    backgroundImage: `url(${pet?.image})`,
                  }}
                  className="hidden lg:block bg-no-repeat rounded-lg shadow-md h-full bg-cover bg-center"
                ></div>
                <InfoCard
                  type="about-me"
                  data={[
                    {
                      label: "Mascota:",
                      value:
                        PET_TYPE_ID[
                          pet?.petTypeId as keyof typeof PET_TYPE_ID
                        ] || "No especifica",
                    },
                    {
                      label: "Raza:",
                      value: pet?.breed || "No especifica",
                    },
                    {
                      label: "Fecha de nacimiento:",
                      value: isoToDdmmyyyy(pet?.birthday) || "No especifica",
                    },
                    {
                      label: "Sexo:",
                      value: enumSexToString(pet?.sex),
                    },
                    {
                      label: "Tamaño:",
                      value: petSizeToString(pet?.petSize.name),
                    },
                    {
                      label: "¿Cómo se lleva con otras personas?",
                      value: pet?.relationWithOtherPeople || "No especifica",
                    },
                    {
                      label: "¿Cómo se lleva con otros animales?",
                      value: pet?.relationWithOtherPets || "No especifica",
                    },
                  ]}
                />
                <InfoCard
                  type="contact"
                  data={[
                    {
                      label: "Nombre:",
                      value:
                        user?.displayName || user?.email || "No especifica",
                    },
                    {
                      label: "Provincia:",
                      value: pet?.province || "No especifica",
                    },
                    {
                      label: "Ciudad:",
                      value: pet?.locality || "No especifica",
                    },
                  ]}
                />
                <InfoCard
                  type="info"
                  data={[
                    {
                      label: "¿Esta castrado?",
                      value:
                        pet?.isNeutered === null ||
                        pet?.isNeutered === undefined
                          ? "No se"
                          : !!pet.isNeutered
                            ? "Si"
                            : "No",
                    },
                    {
                      label: "Alimento:",
                      value: pet?.food || "No especifica",
                    },
                    {
                      label: "Medicamentos:",
                      value: pet?.medication || "No especifica",
                    },
                    {
                      label: `Medalla QR:`,
                      value: pet?.qr?.qrId || "-",
                    },
                    {
                      label: "Información adicional:",
                      value: pet?.additionalInfo || "No especifica",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </Loading>
      </div>
    </div>
  );
}
