"use client";
import Col from "@/app/components/Col";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import { KeeperProfile } from "@/types/keeper.types";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { api } from "@/config/axios.config";
import QuickView from "../components/QuickView";
import KeeperAccommodation from "./components/KeeperAccommodation";
import Back from "@/app/components/Back";
import CardWrapper from "../components/CardWrapper";
import Prices from "./components/Prices";
import Hours from "./components/Hours";
import Map from "./components/Map";
import Comments from "./components/Comments";
import Pets from "./components/Pets";
import Metadata from "@/app/components/Metadata";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";
import { useSearch } from "../../context/SearchContext";

export default function KeeperProfilePage() {
  useDisableBodyScroll(false);
  const params = useParams();
  const kid = params?.kid as string;
  const searchParams = useSearchParams();
  const petServiceId = searchParams.get("petServiceId");
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const { setTargetService, targetService, setSearchKeeper } = useSearch();

  const paramsObj: Record<string, string> = {
    keeperId: kid as string,
  };

  if (petServiceId !== null && petServiceId !== undefined) {
    paramsObj.petServiceId = petServiceId as string;
  }

  const queryParams = new URLSearchParams(paramsObj);

  if (lat) queryParams.append("lat", lat);
  if (lng) queryParams.append("lng", lng);

  const { data, error, isLoading } = useSWR<AxiosResponse<{ resource: any }>>(
    `/profile?${queryParams.toString()}&attributes=*`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );
  const keeper: KeeperProfile | undefined = data?.data.resource;

  useEffect(() => {
    if (keeper) {
      const targetS = petServiceId
        ? keeper.services.find((s) => s.petServiceId === petServiceId)
        : keeper.services[0];
      setTargetService(targetS);
      setSearchKeeper(keeper);
    }
  }, [keeper]);

  if (!!error) {
    throw new Error(error);
  }

  return (
    <>
      <Metadata
        title={`Anfitriones para el cuidado de tu Mascota | SomosBigo`}
        description={
          "Encuentra anfitriones confiables en Argentina para tu mascota con SomosBigo. Conecta con cuidadores expertos y reserva fácilmente en línea."
        }
      />
      <div className="bg-background min-h-[calc(100vh-5.5rem)] p-4">
        <Col gap="sm">
          <CardWrapper>
            <Back text="Perfil de cuidador" />
          </CardWrapper>
          <QuickView keeper={keeper} isLoading={isLoading} />
          <KeeperAccommodation keeper={keeper} />
          <div className="flex flex-col gap-4 md:grid md:grid-cols-12">
            <div className="md:col-span-4 flex flex-col">
              <div className="flex flex-col gap-4">
                {/* Prices Component */}
                <Prices keeper={keeper} />
                {/* Map Component */}
                <Map keeper={keeper} />
                {/* Pets Component */}
                <Pets pets={keeper?.pets} />
              </div>
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-col gap-4">
                {/* Available Hours Component */}
                <Hours
                  setTargetService={setTargetService}
                  targetService={targetService}
                  keeper={keeper}
                  kid={kid}
                />
                {/* Comments Component */}
                <Comments kid={kid} />
              </div>
            </div>
          </div>
        </Col>
      </div>
    </>
  );
}
