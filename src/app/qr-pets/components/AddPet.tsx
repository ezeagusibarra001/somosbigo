import React, { useEffect, useState } from "react";
import { PlusCircleIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { classNames } from "@/utils/app/className";
import { api } from "@/config/axios.config";
import Button from "@/app/components/Button";
import { ApiPet } from "@/types/api.types";

export default function AddPet({
  id,
  callback,
}: {
  id: string;
  callback: () => void;
}) {
  const router = useRouter();
  const param = useParams();
  const searchParams = useSearchParams();
  const petId = searchParams?.get("petId");
  const qrId = param?.id;
  const [selectedPet, setSelectedPet] = useState<ApiPet | null>(null);
  const [loading, setLoading] = useState(false);
  const [pets, setPets] = useState<ApiPet[]>([]);

  const getPets = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/pets");
      setPets(data.resource);
      if (!!petId) {
        handleAsociar(petId);
      }
      if (data.resource.length === 0) {
        router.push(`/mis-mascotas/agregar?qrId=${qrId}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPets();
  }, []);

  const handleAsociar = async (petId?: string) => {
    try {
      if (!petId) {
        throw new Error();
      }
      setLoading(true);
      await api.put(`/qr/${id}`, {
        petId,
      });
      await callback();
      toast.success("Mascota asociada!");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6 justify-start pt-12 items-center text-center">
      <h2 className="text-xl font-semibold">
        Elije la mascota que quieres asociar
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full p-12 h-full overflow-y-scroll">
        {pets?.map((pet, index) => (
          <button
            onClick={() => {
              if (!!pet.qr) {
                toast.dismiss();
                toast.error("Esta mascota ya tiene un QR vinculado");
              } else setSelectedPet(pet);
            }}
            key={index}
            className={classNames(
              "cursor-pointer h-40 shadow-md rounded-md p-4 flex flex-col items-center justify-between",
              pet.name === selectedPet?.name ? "bg-primary-500/40" : "bg=white"
            )}
          >
            <div className="flex justify-center items-center mb-4">
              <img
                src={pet.image as unknown as string}
                alt={pet.name}
                className="w-20 h-20 rounded-full object-cover"
              />
            </div>
            <div className="font-medium mb-2 capitalize">{pet.name}</div>
          </button>
        ))}
        <button
          onClick={() => router.push(`/mis-mascotas/agregar?qrId=${qrId}`)}
          className="h-40 bg-white shadow-md rounded-md p-4 flex flex-col justify-center items-center"
        >
          <PlusCircleIcon className="w-20 h-20 text-primary-500" />
          <p className="font-medium mt-2">Agregar nueva</p>
        </button>
      </div>
      <div className="w-full mx-auto sm:w-2/3 md:w-1/2 p-4 absolute bottom-0 bg-white shadow-md sm:shadow-none border-t sm:border-none border-gray/10">
        <Button
          isLoading={loading}
          disabled={!selectedPet || loading}
          text="Asociar"
          onClick={() => handleAsociar(selectedPet?.id)}
        />
      </div>
    </div>
  );
}
