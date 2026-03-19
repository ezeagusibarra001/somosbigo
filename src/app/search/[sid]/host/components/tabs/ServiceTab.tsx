import Description from "@/app/components/Description";
import Slider from "@/app/components/Slider";
import { useApp } from "@/context/AppContext";
import { KeeperPhotos } from "@/types/api.types";
import { locationTypeComponent } from "@/utils/app/components/locationType";
import React from "react";

export default function ServiceTab() {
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
        <Description text={selectedKeeper?.aboutService || "No tiene"} />
      </div>
      <Slider
        slides={images || []}
        hasImages={selectedKeeper?.keeperPhotos?.length !== 0}
      />
      <div className="flex justify-end">
        {locationTypeComponent(
          selectedKeeper?.user.locations[0].locationType as any
        )}
      </div>
    </div>
  );
}
