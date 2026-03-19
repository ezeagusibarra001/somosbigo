"use client";
import { OptionFilter } from "@/types/global.types";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowPathIcon,
  ClockIcon,
  MapPinIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { locationTypeComponent } from "@/utils/app/components/locationType";
import Map from "@/app/components/Map";
import FilterOpinions from "@/app/components/keeper/FilterOptions";
import OpinionC from "@/app/components/keeper/Opinions";
import { api } from "@/config/axios.config";
import { calculateAverageScore } from "@/utils/app/opinion";
import Icon from "@/app/components/Icon";
import Avatar from "@/app/components/Avatar";
import Description from "@/app/components/Description";
import Slider from "@/app/components/Slider";
import Tabs from "@/app/components/Tabs";
import Metadata from "@/app/components/Metadata";
import { Keeper, KeeperPhotos, Opinion } from "@/types/api.types";

export default function CuidadorID() {
  const [cuidador, setCuidador] = useState<Keeper | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [hasImages, setHasImages] = useState(true);
  const [selectedOption, setSelectedOption] = useState<OptionFilter>("todas");
  const [activeIndex, setActiveIndex] = useState(0);
  const [opinions, setOpinions] = useState<Opinion[]>([]);
  const params = useParams();
  const kid = params?.id;

  const getCuidador = async () => {
    try {
      const { data } = await api.get(`/keepers/${kid}`);
      getOpinions(data.resource.id);
      setCuidador(data.resource as Keeper);
    } catch (error) {
      console.error(error);
    }
  };
  const getOpinions = async (kid: string) => {
    try {
      const { data } = await api.get(`/opinions/keepers/${kid}`);
      setOpinions(data.resource);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getCuidador();
  }, []);

  const activeStyleIcon = useCallback(
    (index: number) => {
      return activeIndex === index
        ? "text-primary-800 stroke-primary-800"
        : "text-grey stroke-grey";
    },
    [activeIndex]
  );

  useEffect(() => {
    const loadImages = async () => {
      if (!cuidador?.keeperPhotos) return [];

      const loadedImages = await Promise.all(
        cuidador.keeperPhotos.map((image: KeeperPhotos) => {
          return new Promise((resolve, reject) => {
            const tempImage = new Image();
            tempImage.src = image.image as string;
            tempImage.onload = () => {
              resolve(
                <img
                  key={image.id}
                  src={image.image}
                  style={{
                    aspectRatio: 16 / 9,
                  }}
                  className="object-contain mx-auto w-full md:w-1/2 object-center"
                ></img>
              );
            };

            tempImage.onerror = () => {
              resolve(null);
            };
          });
        })
      );
      setHasImages(loadedImages.filter((image) => image !== null).length !== 0);
      setImages(loadedImages.filter((image) => image !== null) as string[]);
    };

    loadImages();
  }, [cuidador?.keeperPhotos]);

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
      content: (
        <div className="flex flex-col gap-2">
          <div className="border-b pb-2 border-grey-200">
            <Description text={cuidador?.aboutMe as string} />
          </div>
          <Slider slides={images} hasImages={hasImages} />
          <div className="flex justify-end">
            <div className="flex flex-col gap-3 items-end">
              <div className="flex gap-3 items-center">
                <p className="text-primary-800">Bigo Gold</p>
                <div className="w-6">
                  <Icon name="medal" />
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <p className="text-primary-800 text-sm">Cuidador Verificado</p>
                <ShieldCheckIcon className="w-6" />
              </div>
              <div className="flex gap-2 items-center">
                <p className="text-primary-800 text-sm">
                  En SomosBigo desde{" "}
                  {new Date(cuidador?.createdAt as any).getFullYear()}
                </p>
                <ClockIcon className="w-6" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "Alojamiento",
      icon: (
        <div className="w-6 mt-2">
          <Icon name="casaConParque" className={activeStyleIcon(1)} />
        </div>
      ),
      content: (
        <div className="flex flex-col gap-2">
          <div className="border-b pb-2 border-grey-200">
            <Description text={cuidador?.aboutService as string} />
          </div>
          <Slider slides={images} hasImages={hasImages} />
          <div className="flex justify-end">
            {locationTypeComponent(cuidador?.user.locations[0].locationType)}
          </div>
        </div>
      ),
    },
    {
      label: "Ubicación",
      icon: <MapPinIcon className="text-primary-800 w-8 h-8" />,
      content: (
        <div className="flex flex-col gap-2">
          <div className="border-b pb-2 border-grey-200">
            <Description
              text={cuidador?.user.locations[0]?.locationDescription as string}
            />
          </div>
          <div className="flex justify-end">
            <div className="flex gap-2">
              <div className="flex flex-col items-end">
                <p className="text-sm text-primary-800 font-normal">
                  {cuidador?.user.locations[0]?.address}
                </p>
              </div>
              <MapPinIcon className="text-primary-800 w-8 h-8" />
            </div>
          </div>
          <Map
            useUserLocation={false}
            location={{
              lat: +(cuidador?.user.locations[0]?.lat as number),
              lng: +(cuidador?.user.locations[0]?.lng as number),
            }}
            markerLocationType="default"
          />
        </div>
      ),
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
      content: (
        <div className="flex flex-col gap-2">
          <div className="w-full flex justify-center items-center">
            <FilterOpinions onSelect={(option) => setSelectedOption(option)} />
          </div>
          <div className="flex flex-col gap-6">
            {opinions &&
              opinions
                .filter((opinion) => {
                  if (selectedOption === "todas") {
                    return true;
                  } else if (
                    selectedOption === "buenas" &&
                    opinion.stars >= 3
                  ) {
                    return true;
                  } else if (selectedOption === "malas" && opinion.stars < 3) {
                    return true;
                  }
                  return false;
                })
                .map((opinion) => <OpinionC {...opinion} />)}
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Metadata
        title={"Tu Perfil como Cuidador en Argentina | SomosBigo"}
        description={
          "Únete en SomosBigo como cuidador en Argentina. Ofrece alojamiento, guardería, visitas y paseos para mascotas. Regístrate ya."
        }
      />
      {!cuidador ? (
        <div className="h-[90vh] flex flex-col justify-center items-center">
          <ArrowPathIcon className="w-16 h-16 text-primary-500 animate-spin" />
        </div>
      ) : (
        <div className="p-4 h-full flex flex-col gap-2 pb-24 w-full md:w-4/5 md:mx-auto">
          <div className="flex md:hidden justify-between items-center">
            <div className="w-28 h-28">
              <Avatar image={cuidador.image as string} />
            </div>
            <div className="flex gap-2 flex-col items-end text-right">
              <div>
                <p className="text-2xl font-semibold text-primary-800">
                  {cuidador.user.displayName}
                </p>
              </div>
            </div>
          </div>
          <Tabs
            tabs={tabs}
            onChange={(activeIndex) => setActiveIndex(activeIndex)}
            prefixComponent={
              <>
                <div className="md:flex hidden justify-between items-center">
                  <div className="w-28 h-28">
                    <Avatar image={cuidador.image as string} />
                  </div>
                </div>
                <div className="md:flex hidden gap-2 flex-col items-end text-right">
                  <div>
                    <p className="text-2xl font-semibold text-primary-800">
                      {cuidador.user.displayName}
                    </p>
                  </div>
                </div>
              </>
            }
          />
        </div>
      )}
    </>
  );
}
