"use client";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import { AuthContext } from "@/context/AuthContext";
import { getRandomColor } from "@/utils/app/colors";
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  PencilIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React, { useContext } from "react";
import LoadingWrapper from "../components/LoadingWrapper";
import { usePets } from "../mis-mascotas/context/PetContext";
import { PET_TYPE_ID } from "@/constants/Services";
import Metadata from "../components/Metadata";
import { classNames } from "@/utils/app/className";
import DaysOff from "./components/DaysOff";

export default function ProfileView() {
  const router = useRouter();
  const { userData } = useContext(AuthContext);
  const IS_KEEPER = !!userData?.keeper;
  const { pets, loading } = usePets();

  return (
    <div className="min-h-screen">
      <Metadata
        title={"Tu Perfil de Usuario en SomosBigo | Cuidadores de Mascotas"}
        description={
          "Accede y gestiona tu perfil de usuario en SomosBigo. Conéctate con cuidadores de mascotas, revisa tus reservas y actualiza tu información fácilmente."
        }
      />
      <div className="max-w-7xl mx-auto my-4 sm:my-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-6">
          <div className="flex flex-col gap-6">
            <CardWrapper>
              <LoadingWrapper loading={!userData} count={1}>
                {/* Header */}
                <div className="relative flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    {/* Back Button */}
                    <button
                      onClick={() => {
                        router.back();
                      }}
                      className="w-fit"
                    >
                      <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    {/* Edit Profile */}
                    <div className="sm:absolute top-0 right-0 flex flex-col gap-3">
                      <button
                        onClick={() => {
                          router.push("/cuidador/perfil");
                        }}
                        className={classNames(
                          "text-primary-500 items-center flex gap-2",
                          !IS_KEEPER && "hidden"
                        )}
                      >
                        <HeartIcon className="w-5 h-5" />
                        <span className="text-sm">
                          Editar Perfil del Cuidador
                        </span>
                      </button>
                      <button
                        onClick={() => {
                          router.push("/perfil/editar");
                        }}
                        className="text-grey-400 items-center flex gap-2"
                      >
                        <PencilIcon className="w-5 h-5" />
                        <span className="text-sm">Editar Perfil Personal</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
                      <img
                        style={{
                          backgroundColor: !userData?.photoUrl
                            ? getRandomColor()
                            : "",
                        }}
                        src={userData?.photoUrl ?? "/img/bigo-avatar.png"}
                        alt="Avatar"
                        className="object-cover w-full h-full"
                      />
                    </div>
                    {/* User Information */}
                    <div>
                      <h1 className="text-xl font-semibold">
                        {userData?.firstName ?? "Nombre"}{" "}
                        {userData?.lastName ?? "Apellido"}
                      </h1>
                      {userData?.locations.map((location) => (
                        <p className="text-grey-400" key={location.id}>
                          {location.locality}, {location.province}
                        </p>
                      ))}
                      <p className="text-grey-400">{userData?.email}</p>
                    </div>
                  </div>
                </div>
              </LoadingWrapper>
            </CardWrapper>
            <CardWrapper>
              <LoadingWrapper loading={loading} count={3}>
                {/* Pet List */}
                <div className="flex flex-col gap-4">
                  {pets.map((pet) => (
                    <div
                      key={pet.id}
                      className="flex items-center py-4 border-b border-gray-200"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                        <img
                          src={pet.image ?? "https://via.placeholder.com/100"}
                          alt="Pulquitas"
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="ml-4 flex-1">
                        <h2 className="text-lg font-semibold">{pet.name}</h2>
                        <p className="text-gray-500 capitalize">
                          {pet.breed ??
                            PET_TYPE_ID[
                              pet.petTypeId as keyof typeof PET_TYPE_ID
                            ]}
                        </p>
                      </div>
                      {/* Arrow icon */}
                      <button
                        onClick={() => {
                          router.push(`/mis-mascotas/perfil/${pet.id}`);
                        }}
                      >
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </LoadingWrapper>
            </CardWrapper>
          </div>
          {IS_KEEPER && <DaysOff />}
        </div>
      </div>
    </div>
  );
}
