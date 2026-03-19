"use client";
import React, { useContext, useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { AuthContext } from "@/context/AuthContext";
import { PetNotFound } from "@/app/mis-mascotas/components/PetNotFound";
import { api } from "@/config/axios.config";
import Metadata from "@/app/components/Metadata";
import { Pet } from "@/types/pets.types";
import { usePets } from "@/app/mis-mascotas/context/PetContext";
import PetProfile from "../components/PetProfile";

export default function PerfilMascota() {
  const router = useRouter();
  const { getPets } = usePets();
  const { userData } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [pet, setPet] = useState<Pet | null>(null);
  const params = useParams();
  const pid = params?.id;
  const [openQR, setOpenQR] = useState(false);
  const [code, setCode] = useState("");
  const shouldLinkQR = !pet?.qr?.qrId;

  const getPet = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/pets/${pid}`);
      setPet(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkQR = async () => {
    try {
      toast.loading(shouldLinkQR ? "Vinculando..." : "Desvinculando...");
      const qrCode = shouldLinkQR ? code : pet.qr?.qrId;
      setOpenQR(false);
      if (!qrCode || !pet?.id) {
        throw new Error("");
      }
      await api.put(`/qr/${qrCode}`, {
        petId: shouldLinkQR ? pet?.id : null,
      });
      await getPet();
      toast.dismiss();
      toast.success(
        `El QR ha sido ${shouldLinkQR ? "vinculado" : "desvinculado"}`
      );
    } catch (error) {
      toast.dismiss();
      console.error(error);
    }
  };

  const handleDelete = async () => {
    try {
      toast.loading("Eliminando...");
      await api.delete(`/pets/${pet?.id}`);
      await getPets();
      toast.dismiss();
      toast.success("Tu mascota ha sido eliminada exitosamente");
      router.push("/mis-mascotas");
    } catch (error) {
      toast.dismiss();
      console.error(error);
    }
  };

  useEffect(() => {
    getPet();
  }, []);

  if (!pet && !loading) {
    return (
      <div>
        <PetNotFound />
      </div>
    );
  }
  return (
    <div>
      <Metadata
        title={"Registro de Mascotas en SomosBigo: Cuidadores de Confianza"}
        description={
          "Registra tus mascotas en SomosBigo. Encuentra cuidadores en Argentina para alojamiento, guardería, visitas y paseos. ¡Confía en nosotros!"
        }
      />
      <PetProfile
        loading={loading || !pet || !userData}
        pet={pet}
        user={{
          email: pet?.user?.email,
          displayName: pet?.user?.displayName,
        }}
        handleLinkQR={handleLinkQR}
        handleDelete={handleDelete}
        openQR={openQR}
        setOpenQR={setOpenQR}
        code={code}
        setCode={setCode}
        brand={pet?.qr?.brand}
      />
    </div>
  );
}
