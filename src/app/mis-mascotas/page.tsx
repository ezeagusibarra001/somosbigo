"use client";
import React from "react";
import Loading from "@/app/components/Loading";
import Card from "@/app/mis-mascotas/components/Card";
import Back from "@/app/components/Back";
import { usePets } from "./context/PetContext";
import { useScrollTo } from "@/hooks/useScrollTo";

export default function MisMascotas() {
  const { pets, loading } = usePets();
  useScrollTo("top");

  return (
    <div>
      <Loading isLoading={loading}>
        <div className="min-h-[calc(100vh-6rem)] flex flex-col gap-6 p-6 items-center bg-background">
          <Back />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
            {pets.map((pet) => (
              <Card
                key={pet.id}
                route={`/mis-mascotas/perfil/${pet.id}`}
                image={pet.image}
                title={pet.name}
                qr={pet.qr}
              />
            ))}
            <Card
              route={"/mis-mascotas/agregar"}
              image={"plus"}
              title={"Agregar mascota"}
            />
          </div>
        </div>
      </Loading>
    </div>
  );
}
