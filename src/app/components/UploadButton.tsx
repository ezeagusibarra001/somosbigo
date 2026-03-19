import { TrashIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

interface UploadButtonProps {
  onChange: (images: File[]) => void;
  values?: (string | undefined)[] | null;
  onDelete: (url: string) => void;
  workInProgress: boolean;
  updateImages: (images: string[]) => void;
}

export default function UploadButton({
  onChange,
  values,
  onDelete,
  workInProgress,
}: UploadButtonProps) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [realImagesQty, setRealImagesQty] = useState(0);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const clearFileInput = () => {
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      if (realImagesQty + filesArray.length > 8) {
        toast.error("El maximo de fotos es 8.");
      } else {
        onChange(filesArray);
        const newImages = filesArray.map((file) => URL.createObjectURL(file));
        setImages((prevImages) => [...prevImages, ...newImages]);
      }
    }
  };

  const getRealImages = () => {
    if (divRef.current) {
      const divs = divRef.current.querySelectorAll("div");
      const visibleDivs = Array.from(divs).filter((div) => {
        const computedStyle = window.getComputedStyle(div);
        return computedStyle.getPropertyValue("display") !== "none";
      });
      setRealImagesQty(visibleDivs.length);
    }
  };

  useEffect(() => {
    getRealImages();
  }, [images, values]);

  useEffect(() => {
    if (values) {
      const images: string[] = [];
      values.map((value: any) => {
        if (typeof value === "string") {
          images.push(value);
        } else if (value instanceof Blob) {
          try {
            images.push(URL.createObjectURL(value));
          } catch (error) {
            console.error("Error: Imagen en DB incorrecta.");
          }
        }
      });
      setImages(images);
    }
  }, [values]);

  const handleRemoveImage = (index: number) => {
    if (!workInProgress && values) {
      const image = values[index];
      const newImages = images.filter((_, i) => i !== index);
      setImages(newImages);
      if (image) onDelete(image);
      clearFileInput();
    }
  };
  return (
    <div>
      <input
        ref={uploadInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
        id="uploadInput"
      />
      <label
        htmlFor="uploadInput"
        className="px-4 py-2 bg-primary-500 rounded-full text-white cursor-pointer"
      >
        Agregar fotos
      </label>
      <div ref={divRef} className="mt-4 flex flex-wrap gap-4">
        {images.map((image, index) => {
          return (
            <div key={index} id={"div" + index.toString()} className="relative">
              <img
                src={image}
                alt={`Foto erronea`}
                className="w-full h-32 object-cover"
                onError={(e) => {
                  const imgElement = e.target as HTMLImageElement;
                  const buttonElement = document.querySelector(
                    "#button" + index.toString()
                  ) as HTMLButtonElement;
                  const divElement = document.querySelector(
                    "#div" + index.toString()
                  ) as HTMLButtonElement;
                  if (buttonElement) {
                    buttonElement.style.display = "none";
                  }
                  if (divElement) {
                    divElement.style.display = "none";
                  }
                  imgElement.style.display = "none";
                }}
              />
              <button
                id={"button" + index.toString()}
                className="absolute top-2 right-2 flex p-1 justify-center items-center bg-white rounded-full cursor-pointer"
                onClick={() => handleRemoveImage(index)}
              >
                <TrashIcon className="w-5 h-5 text-grey" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
