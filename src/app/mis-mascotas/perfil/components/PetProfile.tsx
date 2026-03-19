import Back from "@/app/components/Back";
import FloatingMenu from "@/app/components/FloatingMenu";
import Loading from "@/app/components/Loading";
import { Pet } from "@/types/pets.types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Dispatch, SetStateAction, useContext, useState } from "react";
import { usePets } from "@/app/mis-mascotas/context/PetContext";
import Link from "next/link";
import Icon from "@/app/components/Icon";
import {
  EllipsisVerticalIcon,
  PencilIcon,
  QrCodeIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import InfoCard from "./InfoCard";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { enumSexToString, petSizeToString } from "@/utils/app/pets";
import QrModal from "../../components/QrModal";
import DeletedPetModal from "../../components/DeletePetModal";
import { AuthContext } from "@/context/AuthContext";
import BrandBanner from "@/app/components/brand/BrandBanner";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import { Brand } from "@/types/qr.types";
import { PET_TYPE, PET_TYPE_ID } from "@/constants/Services";
interface PetProfile {
  loading: boolean;
  pet?: Pet | null;
  user: {
    email?: string;
    displayName?: string;
  };
  handleLinkQR: () => void;
  handleDelete?: () => void;
  openQR: boolean;
  setOpenQR: Dispatch<SetStateAction<boolean>>;
  code?: string;
  setCode?: Dispatch<SetStateAction<string>>;
  brand?: Brand | null;
}

export default function PetProfile({
  loading,
  pet,
  user,
  handleLinkQR,
  handleDelete,
  openQR,
  setOpenQR,
  code,
  setCode,
  brand,
}: PetProfile) {
  const { userData } = useContext(AuthContext);
  const pathname = usePathname();
  const isQRPath = pathname?.includes("qr-pets");
  const router = useRouter();
  const { pets } = usePets();
  const shouldLinkQR = !pet?.qr?.qrId && !isQRPath;
  const [openDelete, setOpenDelete] = useState(false);
  const searchParams = useSearchParams();
  const route = searchParams?.get("route");
  return (
    <div>
      <Loading isLoading={loading}>
        <div className="min-h-[calc(100vh-5rem)] flex flex-col gap-6 p-6 items-center bg-background">
          <Back
            handleBack={() =>
              router.push(route ? route : isQRPath ? "/" : "/mis-mascotas")
            }
          />
          <div className="flex flex-col gap-4 w-full flex-grow">
            <div className="flex flex-col gap-4 bg-white p-4 rounded-lg">
              <div
                style={{
                  backgroundImage: `url(${pet?.image})`,
                }}
                className="relative lg:hidden h-72 bg-no-repeat rounded-lg shadow-md bg-cover bg-center"
              >
                {brand?.logo && (
                  <div
                    style={{
                      backgroundColor: brand.primaryColor,
                      borderColor: brand.secondaryColor,
                    }}
                    className="absolute -top-4 -right-4 rounded-lg border"
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-16 h-16 object-cover p-1"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <FloatingMenu
                    disabled={isQRPath || userData?.id !== pet?.userId}
                    options={pets
                      .filter((p) => p.id !== pet?.id)
                      .map((p) => ({
                        label: p.name,
                        show: true,
                        onClick: () =>
                          router.push(`/mis-mascotas/perfil/${p.id}`),
                      }))}
                  >
                    <span className="font-bold text-xl lg:text-4xl text-primary-800 first-letter:capitalize">
                      {pet?.name}
                    </span>
                  </FloatingMenu>
                  {brand && (
                    <div
                      style={{
                        backgroundColor: brand.primaryColor,
                        borderColor: brand.secondaryColor,
                      }}
                      className="rounded-lg border h-fit hidden lg:flex"
                    >
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="w-12 h-12 object-cover p-1"
                      />
                    </div>
                  )}
                </div>
                <div className="flex gap-4 items-center">
                  <Link
                    target="_blank"
                    href={`https://wa.me/${pet?.phone?.toString()?.replaceAll("-", "")}?text=${encodeURIComponent(
                      `¡Hola! Encontré a tu ${pet?.petTypeId === PET_TYPE["dog"] ? "perro" : "gato"} ${
                        pet?.name
                      } con la medalla de SomosBigo. Te escribo para coordinar el reencuentro.`
                    )}`}
                  >
                    <Icon
                      name="whatsapp"
                      className="w-10 h-10 text-white bg-primary-500 p-1 rounded-md"
                    />
                  </Link>
                  <FloatingMenu
                    hide={isQRPath || userData?.id !== pet?.userId}
                    stick="right"
                    options={[
                      {
                        show: !isQRPath,
                        label: (
                          <div className="flex gap-2 min-w-44 items-center whitespace-nowrap">
                            <PencilIcon className="text-black w-6 h-6" />
                            <p className="text-sm">Editar perfil de mascota</p>
                          </div>
                        ),
                        onClick: () =>
                          router.push(`/mis-mascotas/editar/${pet?.id}`),
                      },
                      {
                        show: userData?.id === pet?.userId,
                        label: (
                          <div className="flex gap-2 min-w-44 items-center whitespace-nowrap">
                            {!shouldLinkQR ? (
                              <>
                                <QrCodeIcon className="text-red-500 w-6 h-6" />
                                <p className="text-sm text-red-500">
                                  Desenlazar QR
                                </p>
                              </>
                            ) : (
                              <>
                                <QrCodeIcon className="text-black w-6 h-6" />
                                <p className="text-sm">Enlazar QR</p>
                              </>
                            )}
                          </div>
                        ),
                        onClick: () => setOpenQR(true),
                      },
                      {
                        show: !isQRPath,
                        label: (
                          <div className="flex gap-2 min-w-44 items-center whitespace-nowrap">
                            <XMarkIcon className="text-red-500 w-6 h-6" />
                            <p className="text-sm text-red-500">
                              Quitar mascota
                            </p>
                          </div>
                        ),
                        onClick: () => setOpenDelete(true),
                      },
                    ]}
                    noArrow
                  >
                    <EllipsisVerticalIcon className="w-10 h-10 text-white bg-primary-500 p-1 rounded-md" />
                  </FloatingMenu>
                </div>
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
                      PET_TYPE_ID[pet?.petTypeId as keyof typeof PET_TYPE_ID] ||
                      "No especifica",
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
                    value: user?.displayName || user?.email || "No especifica",
                  },
                  {
                    label: "Teléfono:",
                    value: pet?.phone?.toString() || "No especifica",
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
                      pet?.isNeutered === null || pet?.isNeutered === undefined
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
                    label: `Medalla QR ${brand ? `${brand.name} ®` : ""}:`,
                    value:
                      (isQRPath ? pathname?.split("/")[2] : pet?.qr?.qrId) ||
                      "-",
                  },
                  {
                    label: "Información adicional:",
                    value: pet?.additionalInfo || "No especifica",
                  },
                ]}
              />
            </div>
          </div>
          {/* <CardWrapper className="w-full py-2">
            <BrandBanner brand={brand} />
          </CardWrapper> */}
        </div>
      </Loading>
      <QrModal
        openQr={openQR}
        setOpenQr={setOpenQR}
        handleLink={handleLinkQR}
        code={code}
        setCode={setCode}
        loading={loading}
        status={shouldLinkQR ? "add" : "delete"}
      />
      {!!handleDelete && (
        <DeletedPetModal
          openDelete={openDelete}
          setOpenDelete={setOpenDelete}
          handleConfirm={handleDelete}
        />
      )}
    </div>
  );
}
