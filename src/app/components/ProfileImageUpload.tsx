import React, { useEffect, useState } from "react";

import { Area } from "react-easy-crop";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";
import { generateUniqueID } from "@/utils/app/string";
import ImageCropper from "@/app/components/ImageCropper";
import { dataURLToFile } from "@/utils/app/images";

interface ProfileImageUpload {
  onChange: (image: string | File | undefined) => void;
  value?: string | File | null;
  buttonText?: string;
  hasCrop?: boolean;
  noText?: boolean;
  error?: string;
}

export default function ProfileImageUpload({
  onChange,
  value,
  buttonText = "Subir foto",
  hasCrop = true,
  noText,
  error,
}: ProfileImageUpload) {
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [imageAfterCrop, setImageAfterCrop] = useState<string>("");
  const [showCrop, setShowCrop] = useState(false);
  useDisableBodyScroll(showCrop);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        setSelectedImage(reader.result as string);
        if (!!hasCrop) {
          setShowCrop(true);
        } else {
          onChange(file);
          setImageAfterCrop(reader.result as string);
        }
      };
    }
  };

  const onCropDone = (imgCroppedArea: Area) => {
    const canvas = document.createElement("canvas");
    canvas.width = imgCroppedArea.width;
    canvas.height = imgCroppedArea.height;

    const context = canvas.getContext("2d");

    let imageObj1 = new Image();
    imageObj1.onload = function () {
      if (context) {
        // Check if context exists
        // Clear canvas with white background for PNG images
        context.fillStyle = "white"; // Set fill style to white
        context.fillRect(0, 0, canvas.width, canvas.height); // Fill canvas with white color

        // Draw the image onto the canvas
        context.drawImage(
          imageObj1,
          imgCroppedArea.x,
          imgCroppedArea.y,
          imgCroppedArea.width,
          imgCroppedArea.height,
          0,
          0,
          imgCroppedArea.width,
          imgCroppedArea.height
        );

        const dataURL = canvas.toDataURL("image/jpeg");
        onChange(dataURLToFile(dataURL, "profile.jpg"));
        setImageAfterCrop(dataURL);
        setShowCrop(false);
      }
    };
    imageObj1.src = selectedImage;
  };

  const onCropCancel = () => setShowCrop(false);

  useEffect(() => {
    if (typeof value === "string") {
      setImageAfterCrop(value);
    }
  }, [value]);

  const id = generateUniqueID();

  return (
    <>
      <div className="flex items-center justify-start">
        <input
          type="file"
          id={id}
          className="hidden"
          accept="image/*"
          onChange={handleImageChange}
        />
        {/* <div className="w-32 h-32 border border-gray-300 rounded-full overflow-hidden">
          {selectedImage ? (
            <img
              src={selectedImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <span className="text-2xl">+</span>
            </div>
          )}
        </div> */}
        <div className="col-span-full flex items-center gap-x-4 md:gap-x-8">
          {imageAfterCrop !== "" ? (
            <div>
              <img
                src={imageAfterCrop}
                alt="Perfil imagen"
                className="h-24 w-24 flex-none rounded-lg bg-background object-cover hover:opacity-70"
              />
              {selectedImage !== "" && !!hasCrop && (
                <button
                  onClick={() => setShowCrop(true)}
                  className="text-xs mt-2 py-1 w-24 cursor-pointer rounded-md border border-green font-semibold text-green shadow-sm text-center"
                >
                  Editar foto
                </button>
              )}
            </div>
          ) : (
            <div className="h-24 w-24 flex-none rounded-lg flex justify-center items-center bg-background">
              <p className="font-light text-green text-sm">Sin foto</p>
            </div>
          )}
          <div className="flex flex-col justify-center items-center">
            <label
              htmlFor={id}
              className="relative cursor-pointer rounded-md w-44 text-center bg-primary-500 p-3 text-sm font-semibold text-white shadow-sm"
            >
              {buttonText}
            </label>
            {!noText && (
              <p className="mt-2 text-xs leading-5 text-gray-400">
                (Para que el dueño de la mascota pueda reconocerte)
              </p>
            )}

            <p className="mt-2 text-xs leading-5 text-gray-400">
              JPG, GIF or PNG. 1MB max.
            </p>
          </div>
        </div>
      </div>
      {!!error && <p className="text-xs mt-1 text-red-500">{error}</p>}
      {showCrop && (
        <ImageCropper
          image={selectedImage}
          onCropDone={onCropDone}
          onCropCancel={onCropCancel}
        />
      )}
    </>
  );
}
