"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Tabs from "@/app/components/Tabs";
import { formatCurrency } from "@/utils/app/money";
import Button from "@/app/components/Button";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import HostHeader from "./components/HostHeader";
import { useApp } from "@/context/AppContext";
import { SERVICES } from "@/constants/Services";
import { getActivity } from "@/utils/app/keepers/host";
import Icon from "@/app/components/Icon";
import { ShieldCheckIcon, StarIcon } from "@heroicons/react/24/outline";
import HostTab from "./components/tabs/HostTab";
import ServiceTab from "./components/tabs/ServiceTab";
import { calculateDistance } from "@/utils/app/location";
import MapTab from "./components/tabs/MapTab";
import { calculateAverageScore } from "@/utils/app/opinion";
import OpinionTab from "./components/tabs/OpinionTab";
import { api } from "@/config/axios.config";
import toast from "react-hot-toast";
import { useValidatePage } from "@/hooks/keepers/useValidatePage";
import Metadata from "@/app/components/Metadata";
import { Opinion } from "@/types/api.types";
import { oneIfZeroElse } from "@/utils/app/numbers";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";

export default function Host() {
  useDisableBodyScroll(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const petType = searchParams?.get("type");
  const kid = searchParams?.get("kid");
  const params = useParams();
  const serviceKey = params?.sid as keyof typeof SERVICES;
  const { selectedKeeper, form } = useApp();
  const { isReady } = useValidatePage("host", form, selectedKeeper);
  const [activeIndex, setActiveIndex] = useState(0);
  const [opinions, setOpinions] = useState<Opinion[]>([]);
  const price = useMemo(() => {
    const keeperPrice = selectedKeeper?.services.find(
      (s) => s.petServiceId === SERVICES[serviceKey]
    )?.price;
    return keeperPrice ? Number(keeperPrice) : undefined;
  }, [selectedKeeper]);

  const totalPrice = useMemo(() => {
    if (!price || !selectedKeeper) {
      return;
    }
    return (
      (form.selectedDays.length - oneIfZeroElse(serviceKey === "alojamiento")) *
      price
    );
  }, [form, price]);

  const activeStyleIcon = useCallback(
    (index: number) => {
      return activeIndex === index
        ? "text-primary-800 stroke-primary-800"
        : "text-grey stroke-grey";
    },
    [activeIndex]
  );

  const distance = useMemo(() => {
    if (selectedKeeper) {
      return calculateDistance(
        {
          lat: +selectedKeeper.user.locations[0].lat,
          lng: +selectedKeeper.user.locations[0].lng,
        },
        form.address?.location
      );
    } else {
      return null;
    }
  }, [selectedKeeper]);

  const getOpinions = async () => {
    try {
      const { data } = await api.get(`/opinions/keepers/${selectedKeeper?.id}`);
      setOpinions(data.resource);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isReady) {
      getOpinions();
    }
  }, []);

  const tabs = [
    {
      label: "Anfitrión",
      icon: (
        <div className="flex gap-2">
          <div className="w-6 mt-2">
            <Icon name="medal" />
          </div>
          <ShieldCheckIcon className={`w-6 ${activeStyleIcon(0)}`} />
        </div>
      ),
      content: <HostTab />,
    },
    {
      label: "Alojamiento",
      icon: (
        <div className="w-6 mt-2">
          <Icon name="casaConParque" className={activeStyleIcon(1)} />
        </div>
      ),
      content: <ServiceTab />,
    },
    {
      label: "Ubicación",
      icon: (
        <p
          className={`${activeStyleIcon(
            2
          )} text-xs sm:text-sm md:text-base mt-2`}
        >
          a {distance?.toFixed(2)} km.
        </p>
      ),
      content: <MapTab distance={distance} />,
    },
    {
      label: "Opiniones",
      icon: (
        <div className="flex gap-1 mt-2">
          <StarIcon className={`${activeStyleIcon(3)} w-5`} />
          <p
            className={`${activeStyleIcon(3)} text-xs sm:text-sm md:text-base`}
          >
            {calculateAverageScore(opinions)}
          </p>
        </div>
      ),
      content: <OpinionTab opinions={opinions} />,
    },
  ];

  return (
    <>
      <Metadata
        title={`Anfitriones para el ${serviceKey.replaceAll("-", " ")} de tu Mascota | SomosBigo`}
        description={
          "Encuentra anfitriones confiables en Argentina para tu mascota con SomosBigo. Conecta con cuidadores expertos y reserva fácilmente en línea."
        }
      />
      <div className="p-4 h-full flex flex-col gap-2 pb-24 w-full md:w-4/5 md:mx-auto">
        <HostHeader
          mobile
          price={price}
          image={selectedKeeper?.image || ""}
          name={selectedKeeper?.user.displayName}
        />
        <Tabs
          tabs={tabs}
          onChange={(activeIndex) => setActiveIndex(activeIndex)}
          prefixComponent={
            <HostHeader
              price={price}
              image={selectedKeeper?.image || ""}
              name={selectedKeeper?.user.displayName}
            />
          }
        />
        <div className="w-full flex p-4 justify-between md:justify-around items-center bg-white z-10 h-24 fixed bottom-0 left-0 border-t border-grey-200">
          <div className="flex flex-col">
            <div className="flex gap-2"></div>
            <p className="text-xl text-primary-800 font-medium">
              {formatCurrency(totalPrice)}
            </p>
            <p className="text-sm text-primary-800">
              {form.selectedDays.length -
                oneIfZeroElse(serviceKey === "alojamiento")}{" "}
              {getActivity(serviceKey)} | {form.checkin} al {form.checkout}
            </p>
          </div>
          <div className="w-1/3">
            <Button
              text="Continuar"
              onClick={() => {
                router.push(
                  `/search/${serviceKey}/form?kid=${kid}&type=${petType}`
                );
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
