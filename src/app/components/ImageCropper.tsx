import React, { useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import Button from "@/app/components/Button";

interface Props {
  image: string;
  onCropDone: (croppedArea: Area) => void;
  onCropCancel: () => void;
}

export default function ImageCropper({
  image,
  onCropDone,
  onCropCancel,
}: Props) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const [croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [aspectRatio, setAspectRatio] = useState(1 / 1);

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedArea(croppedAreaPixels);
  };

  return (
    <div className="fixed left-0 top-0 w-full h-screen z-50 bg-black/50">
      <Cropper
        image={image}
        aspect={aspectRatio}
        crop={crop}
        zoom={zoom}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onCropComplete={onCropComplete}
        style={{
          containerStyle: {
            width: "100%",
            height: "80%",
            backgroundColor: "#fff",
          },
        }}
      />
      <div className="absolute bottom-0 h-[30%] py-6 w-full flex flex-col justify-start sm:justify-center items-center gap-3 bg-white">
        <div className="flex justify-center gap-10 px-10 items-center w-full md:w-1/2">
          <Button
            text="Cancelar"
            color="violet"
            variant="secondary"
            onClick={onCropCancel}
          />
          <Button
            text="Guardar"
            onClick={() => onCropDone(croppedArea as Area)}
          />
        </div>
        <div className="flex justify-center gap-10 px-10 items-center w-full md:w-1/2">
          <Button
            color="black"
            text="Zoom +"
            onClick={() => setZoom(zoom + 0.2)}
          />
          <Button
            text="Zoom -"
            variant="secondary"
            color="black"
            onClick={() => setZoom(Math.max(zoom - 0.2, 1))}
          />
        </div>
      </div>
    </div>
  );
}
