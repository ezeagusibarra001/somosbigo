import React, { useContext, useState } from "react";
import { QrCodeIcon } from "@heroicons/react/24/outline";
import { AuthContext } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import Modal from "@/app/components/Modal";
import Input from "@/app/components/Input";
import { ApiPet } from "@/types/api.types";

export default function LinkQR({ mascota }: { mascota?: ApiPet }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const { userData } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const getValidQrCodes = async (codeToCompare: string | undefined) => {
    try {
      const { data } = await api.get(`/qr/${codeToCompare}`);
      return data.resource;
    } catch (error) {
      console.error(error);
    }
  };

  const handleLink = async () => {
    try {
      setLoading(true);
      const qrCode = await getValidQrCodes(code);
      if (!userData || !qrCode || !mascota?.id) {
        throw new Error();
      }
      await api.put(`/qr/${code}`, {
        petId: mascota?.id,
      });
      setOpen(false);
      toast.success("Mascota asociada!");
      router.push("/mis-mascotas");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDesvincular = async () => {
    try {
      setLoading(true);
      const qrCode = await getValidQrCodes(mascota?.qr?.qrId);
      if (!userData || !qrCode) {
        throw new Error();
      }
      await api.put(`/qr/${qrCode.qrId}`, {
        petId: null,
      });
      toast.success("Mascota desvinculada!");
      router.push("/mis-mascotas");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!!mascota?.qr ? (
        <Button
          size="mini"
          color="red"
          text="Desvincular Medalla QR"
          onClick={handleDesvincular}
          sufixIcon={<QrCodeIcon className="w-6 h-6" />}
          isLoading={loading}
          disabled={loading}
        />
      ) : (
        <Button
          isLoading={loading}
          size="mini"
          disabled={!!mascota?.qr}
          color="orange"
          text="Vincular Medalla QR"
          onClick={() => setOpen(true)}
          sufixIcon={<QrCodeIcon className="w-6 h-6" />}
        />
      )}
      <Modal open={open} setOpen={setOpen} noButton>
        <div className="flex flex-col gap-4 p-4 rounded-2xl">
          <h2 className="font-bold text-2xl text-center text-primary-800">
            Vincula tu medalla QR
          </h2>
          <Input
            label="Código de la medalla"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="AR123SB"
            borderRadius="rounded-lg"
          />
          <Button
            isLoading={loading}
            text="Vincular"
            onClick={handleLink}
            disabled={loading}
          />
          <Button
            text="Cerrar"
            color="white"
            className="font-bold underline"
            onClick={() => setOpen(false)}
          />
        </div>
      </Modal>
    </>
  );
}
