"use client";
import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import Metadata from "../components/Metadata";
import Col from "../components/Col";
import CardWrapper from "../search/keeper/components/CardWrapper";
import Back from "../components/Back";
import QuickView from "../search/keeper/components/QuickView";
import Prices from "../search/keeper/[kid]/components/Prices";
import Map from "../search/keeper/[kid]/components/Map";
import Pets from "../search/keeper/[kid]/components/Pets";
import Hours from "../search/keeper/[kid]/components/Hours";
import Skeleton from "../components/Skeleton";
import SectionTitle from "../search/keeper/components/SectionTitle";

export default function page() {
  const { tag } = useParams();

  useEffect(() => {
    if (tag) {
      window.location.href = `${process.env.NEXT_PUBLIC_AWS_API_URL}/keepers/tags/${tag}`;
    }
  }, [tag]);

  return (
    <>
      <Metadata
        title={`${tag} | Cuidador de Mascotas en Argentina | SomosBigo`}
        description={`Visita el perfil de ${tag} en SomosBigo y descubre un cuidador de confianza para tu mascota. ${tag} ofrece servicios de alojamiento, paseos y más en Argentina. Revisa precios, disponibilidad y reserva fácilmente.`}
      />
      <div className="bg-background min-h-[calc(100vh-5.5rem)] p-4">
        <Col gap="sm">
          <CardWrapper>
            <Back text="Perfil de cuidador" />
          </CardWrapper>
          <QuickView keeper={undefined} isLoading />
          <div className="flex flex-col gap-4 md:grid md:grid-cols-12">
            <div className="md:col-span-4 flex flex-col">
              <div className="flex flex-col gap-4">
                {/* Prices Component */}
                <Prices keeper={undefined} />
                {/* Map Component */}
                <Map keeper={undefined} />
                {/* Pets Component */}
                <Pets pets={undefined} />
              </div>
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-col gap-4">
                {/* Available Hours Component */}
                <SectionTitle className="hidden md:flex" section="hours" />
                <CardWrapper>
                  <Skeleton noDots count={4} />
                </CardWrapper>
              </div>
            </div>
          </div>
        </Col>
      </div>
    </>
  );
}
