import { Pet, Pet as PetType } from "@/types/global.types";
import React, { useEffect, useState } from "react";
import { PhoneArrowDownLeftIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import Button from "@/app/components/Button";
import Icon from "@/app/components/Icon";
import Modal from "@/app/components/Modal";
import { useRouter } from "next/navigation";
import { ApiPet, Qr } from "@/types/api.types";
import { PET_TYPE, PET_TYPE_ID } from "@/constants/Services";

export default function LandingPet({ qrCode }: { qrCode: Qr }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { pet } = qrCode;
  const [pets, setPets] = useState<ApiPet[]>([]);

  const getPets = async () => {
    const { data } = await api.get("/pets");
    setPets(data.resource);
  };

  useEffect(() => {
    getPets();
  }, []);

  const petAge = () => {
    const petDate = new Date(pet.birthday);
    const today = new Date();
    const years = today.getFullYear() - (petDate?.getFullYear() || 0);
    if (years === 0) {
      return "menos de 1 año";
    }
    return years + " " + (years > 1 ? "años" : "año");
  };

  const isMyPet = !!pets?.find((petUser) => petUser.id == pet.id);

  const handleDesvincular = async () => {
    try {
      setLoading(true);
      await api.put(`/qr/${qrCode.qrId}`, {
        petId: null,
      });
      toast.success("Mascota desvinculada!");
      router.replace("/mis-mascotas", undefined);
      window.location.reload();
    } catch (error) {
      toast.error("Error al desvincular mascota");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-4 w-full md:w-2/3 lg:w-1/2 md:mx-auto rounded-lg shadow-md sm:my-6">
        <div className="w-full bg-cream/50 h-[30vh] py-4">
          <img
            src={pet.image as string}
            alt={pet.name}
            className="h-full mx-auto rounded-lg"
          />
        </div>
        <div className="min-h-[50vh] w-full p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-2xl font-bold capitalize">{pet.name}</h3>
            <p className="font-light">{pet.phone}</p>
          </div>
          <p>
            Hola soy {pet.name} y tengo {petAge()} de edad. Soy{" "}
            {pet.sex === "FEMALE" ? "una linda" : "un lindo"}{" "}
            {PET_TYPE_ID[pet.petTypeId as keyof typeof PET_TYPE_ID]?.slice(
              0,
              -1
            )}
            {pet.sex === "FEMALE" ? "a" : "o"} {pet.breed ? pet.breed : ""}.
            Accidentalmente me separe de mi familia. Por favor contacta
            directamente a{" "}
            {!pet.user?.displayName ? "mi dueño/a" : pet.user.displayName} para
            ayudarme a regresar a casa.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mt-auto">
            <Button
              color="orange"
              size="normal"
              text="Whatsapp"
              onClick={() => {
                window.open(
                  `https://wa.me/${pet.phone}?text=Hola ${qrCode.pet.user?.displayName || ""}, escontré a ${pet.name} a través de SomosBigo. Me gustaría coordinar el encuentro.`
                );
              }}
              sufixIcon={
                <div className="w-6">
                  <Icon name="wpp" className="stroke-white fill-white" />
                </div>
              }
            />
            <Button
              text="Llamar"
              onClick={() => {
                window.open("tel:" + pet.phone);
              }}
              sufixIcon={<PhoneArrowDownLeftIcon className="w-6 text-white" />}
            />
            {isMyPet && (
              <Button
                text="Desvincular mascota"
                onClick={() => setOpen(true)}
                color="red"
                isLoading={loading}
                disabled={loading}
              />
            )}
          </div>
        </div>
      </div>
      <Modal open={open} setOpen={setOpen}>
        <div className="flex flex-col gap-4">
          <h2 className="text-xl text-center font-bold">
            Estas seguro que queres desvincular la mascota?
          </h2>
          <p className="text-center">
            Al desvincular la mascota, el QR quedara libre para que puedas
            utilizarlo con otra mascota de tu preferencia.
          </p>
          <Button
            text="Desvincular mascota"
            onClick={handleDesvincular}
            color="red"
            isLoading={loading}
            disabled={loading}
          />
        </div>
      </Modal>
    </>
  );
}
