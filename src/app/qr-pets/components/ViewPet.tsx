import PetProfile from "@/app/mis-mascotas/perfil/components/PetProfile";
import { api } from "@/config/axios.config";
import { QR } from "@/types/qr.types";
import React, { useState } from "react";
import toast from "react-hot-toast";

interface ViewPet {
  qrCode: QR | null;
  loading: boolean;
  callback: () => void;
}

export default function ViewPet({ qrCode, loading, callback }: ViewPet) {
  const [openQR, setOpenQR] = useState(false);

  const handleLinkQR = async () => {
    try {
      toast.loading("Desvinculando...");
      setOpenQR(false);
      if (!qrCode || !qrCode?.pet?.id) {
        throw new Error("");
      }
      await api.put(`/qr/${qrCode.qrId}`, {
        petId: null,
      });
      await callback();
      toast.dismiss();
      toast.success(`El QR ha sido desvinculado`);
    } catch (error) {
      toast.dismiss();
      console.error(error);
    }
  };
  return (
    <PetProfile
      loading={loading}
      pet={qrCode?.pet}
      user={{
        email: qrCode?.pet?.user?.email,
        displayName: qrCode?.pet?.user?.displayName,
      }}
      handleLinkQR={handleLinkQR}
      openQR={openQR}
      setOpenQR={setOpenQR}
      brand={qrCode?.brand}
    />
  );
}
