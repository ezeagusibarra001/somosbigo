import Description from "@/app/components/Description";
import Icon from "@/app/components/Icon";
import Slider from "@/app/components/Slider";
import { useApp } from "@/context/AppContext";
import { KeeperPhotos } from "@/types/api.types";
import { ClockIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import React from "react";

export default function HostTab() {
  const { selectedKeeper } = useApp();
  const images = selectedKeeper?.keeperPhotos?.map((photo: KeeperPhotos) => (
    <img
      key={photo.id}
      src={photo.image}
      style={{
        aspectRatio: 16 / 9,
      }}
      className="object-contain mx-auto w-full md:w-1/2 object-center"
    ></img>
  ));

  return (
    <div className="flex flex-col gap-2">
      <div className="border-b pb-2 border-grey-200">
        <Description text={selectedKeeper?.aboutMe || "No tiene"} />
      </div>
      <Slider
        slides={images || []}
        hasImages={selectedKeeper?.keeperPhotos?.length !== 0}
      />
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
              {new Date(
                selectedKeeper?.createdAt || "2024-01-01"
              ).getFullYear()}
            </p>
            <ClockIcon className="w-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
