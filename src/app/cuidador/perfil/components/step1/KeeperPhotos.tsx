import React, { useMemo, useRef } from "react";
import { useKeeper } from "../../context/KeeperContext";
import toast from "react-hot-toast";
import { TrashIcon } from "@heroicons/react/24/outline";
import { KeeperPhoto } from "@/types/keeper.types";
import { api } from "@/config/axios.config";

export default function KeeperPhotos({
  state,
}: {
  state: "aboutYou" | "accommodation";
}) {
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const { aboutYou, handleChange, accommodation, setLoading } = useKeeper();

  const STATES_MAP = {
    aboutYou: {
      state: aboutYou,
      keeperPhotos: aboutYou?.keeperPhotos,
      key: "keeperPhotos",
      route: "keeper-photos",
    },
    accommodation: {
      state: accommodation,
      keeperPhotos: accommodation?.accommodationPhotos,
      key: "accommodationPhotos",
      route: "accommodation-photos",
    },
  };

  const keeperPhotos = useMemo(() => {
    return STATES_MAP[state].keeperPhotos || [];
  }, [STATES_MAP[state].state]);
  const emptySlots = Math.max(4 - keeperPhotos?.length, 0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      if (keeperPhotos.length + filesArray.length > 8) {
        toast.error("El maximo de fotos es 8.");
      } else {
        const newImages = filesArray.map((file) => ({
          id: "update",
          image: file,
        }));
        handleChange(state, {
          [STATES_MAP[state].key]: [...keeperPhotos, ...newImages],
        });
      }
    }
  };

  const handleFileDelete = async (
    imageToDelete: KeeperPhoto,
    index: number
  ) => {
    try {
      setLoading(true);
      let updatedPhotos: KeeperPhoto[] = [];
      if (imageToDelete.id !== "update") {
        // await api.delete(`/${STATES_MAP[state].route}/${imageToDelete.id}`);
        updatedPhotos = keeperPhotos.filter(
          (image) => image.id !== imageToDelete.id
        );
      } else {
        updatedPhotos = keeperPhotos.filter((image, i) => i !== index);
      }

      handleChange(state, {
        [STATES_MAP[state].key]: updatedPhotos,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex gap-8 flex-wrap">
      <div className="grid grid-cols-4 gap-4">
        {keeperPhotos.map((image, index) => {
          const imageUrl =
            typeof image.image === "string"
              ? image.image
              : URL.createObjectURL(image.image as File);

          return (
            <div
              key={index}
              className="border relative border-background-stroke rounded-lg aspect-square min-h-16 md:min-h-24 max-h-24"
            >
              <button
                onClick={() => handleFileDelete(image, index)}
                className="absolute w-5 h5 right-1 top-1 bg-white rounded-md p-0.5"
              >
                <TrashIcon />
              </button>
              <img
                src={imageUrl}
                className="w-full h-full object-cover object-center rounded-lg"
              />
            </div>
          );
        })}

        {[...Array(emptySlots)].map((_, index) => (
          <div
            key={`empty-${index}`}
            className="border border-background-stroke rounded-lg aspect-square min-h-16 md:min-h-24 max-h-24"
          ></div>
        ))}
      </div>
      <input
        ref={uploadInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
        id="uploadInput"
        accept="image/*"
      />
      <div className="my-auto flex flex-col gap-2 justify-center text-center">
        <label
          htmlFor="uploadInput"
          className="px-4 py-2 border border-primary-500 rounded-md text-primary-500 cursor-pointer w-full md:self-center md:w-44 text-center"
        >
          Agregar fotos
        </label>
        <p className="font-light text-sm">(Hasta 8 imágenes)</p>
      </div>
    </div>
  );
}
