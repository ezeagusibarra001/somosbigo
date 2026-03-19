import Loading from "@/app/components/Loading";
import Map from "@/app/components/Map";
import { PencilIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import KeeperCard from "./KeeperCard";
import { SERVICES } from "@/constants/Services";
import { SearchForm } from "@/types/services.types";
import { useApp } from "@/context/AppContext";
import { Keeper } from "@/types/keeper.types";
import Button from "@/app/components/Button";
import Paginator from "@/app/components/Paginator";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";
import { useScrollTo } from "@/hooks/useScrollTo";
import Col from "@/app/components/Col";

interface KeepersMap {
  keepers: Keeper[] | null;
  form: SearchForm;
}

export default function KeepersMap({ keepers, form }: KeepersMap) {
  useDisableBodyScroll(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  const { setSelectedKeeper, currentPage, setCurrentPage, totalPages } =
    useApp();
  const petType = searchParams?.get("type") as keyof typeof labelMap;
  const serviceKey = params?.sid as keyof typeof SERVICES;
  const labelMap = {
    Gato: "gatos",
    Perro: "perros",
    Ambos: "perros y gatos",
  };
  useScrollTo("top");

  return (
    <div className="mx-4 my-2 flex flex-col gap-4 overflow-hidden">
      <div className="flex flex-col sm:flex-row-reverse h-[calc(100svh-6rem)]">
        <div className="w-full sm:w-1/2 sm:h-full h-[25svh]">
          <Map
            classes="w-full h-full"
            useUserLocation={false}
            location={form.address?.location}
            markers={keepers
              ?.map((c) => ({
                lat: +c.user.locations[0].lat,
                lng: +c.user.locations[0].lng,
              }))
              .filter((l) => l)}
          />
        </div>
        <div className="flex flex-col gap-2 w-full sm:w-1/2 h-[calc(100svh-6rem-25svh)] sm:h-full">
          <div className="flex flex-col gap-2 pt-2 sm:pt-0">
            <div className="flex justify-between items-start pr-4">
              <div>
                {
                  <h3 className="text-base sm:text-xl text-primary-800 font-medium">
                    {form.address?.address}, desde {form.checkin} al{" "}
                    {form.checkout}
                  </h3>
                }
                <h4
                  id="service-page"
                  className="text-grey text-sm sm:text-lg first-letter:capitalize"
                >
                  {serviceKey.replaceAll("-", " ")} para {labelMap[petType]}
                </h4>
              </div>
              <button
                onClick={() =>
                  router.push(`/?petService=${serviceKey}&petType=${petType}`)
                }
                className="p-2 bg-black/20 rounded-full"
              >
                <PencilIcon className="text-primary-800 w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="hidden sm:flex justify-between items-center">
            <h3 className="text-xl text-primary-800 font-medium">Resultados</h3>
            {/* <AdjustmentsHorizontalIcon className="w-8 text-primary-800" /> */}
          </div>
          <div
            data-testid="keepers-map"
            className="overflow-y-auto overflow-x-hidden h-screen sm:h-full"
          >
            <Loading isLoading={!keepers} loader="skeleton">
              {keepers?.map((cuidador, index) => (
                <KeeperCard
                  onClick={(keeper) => {
                    setSelectedKeeper(cuidador);
                    router.push(
                      // `/search/${serviceKey}/host?kid=${keeper.id}&type=${petType}`
                      `/search/keeper/${keeper.id}?petServiceId=${SERVICES[serviceKey]}`
                    );
                  }}
                  key={index}
                  cuidador={cuidador}
                  userLocation={form.address?.location}
                  type={serviceKey}
                />
              ))}
              {keepers?.length === 0 && (
                <div className="flex flex-col gap-5 text-center justify-center items-center h-[40vh] md:h-[50vh] pr-4">
                  <Col gap="xs">
                    <h3 className="text-2xl font-bold text-primary-800">
                      Lo sentimos, todavía no contamos con cuidadores en esta
                      localidad.
                    </h3>
                    <p className="text-grey">
                      Estamos trabajando para llegar a más zonas. Por favor,
                      intenta ajustar los filtros o buscar en una localidad
                      cercana. ¡Gracias por tu paciencia y comprensión!
                    </p>
                  </Col>
                  <Button
                    id="search-again"
                    text="Volver a buscar"
                    onClick={() =>
                      router.push(
                        `/?petService=${serviceKey}&petType=${petType}`
                      )
                    }
                  />
                </div>
              )}
            </Loading>
            <div className="w-full pb-10">
              <Paginator
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
