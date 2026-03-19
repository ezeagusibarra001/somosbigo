import Button from "@/app/components/Button";
import Input from "@/app/components/Input";
import Modal from "@/app/components/Modal";
import { Color } from "@/types/components.types";
import React from "react";

interface QrModalProps {
  openQr: boolean;
  setOpenQr: (value: boolean) => void;
  handleLink: () => void;
  code?: string;
  setCode?: (value: string) => void;
  loading: boolean;
  status: "add" | "delete";
}

export default function QrModal({
  openQr,
  setOpenQr,
  handleLink,
  code,
  setCode,
  loading,
  status,
}: QrModalProps) {
  const qrModalMap = {
    add: {
      title: "Vincula tu medalla QR",
      button: "Vincular",
      color: "violet",
    },
    delete: {
      title: "Desvincular medalla QR",
      button: "Desvincular",
      color: "red",
    },
  };

  return (
    <Modal open={openQr} setOpen={setOpenQr} noButton>
      <div className="flex flex-col gap-4 p-4 rounded-2xl">
        <h2 className="font-bold text-2xl text-center text-primary-800">
          {qrModalMap[status].title}
        </h2>
        {status === "add" && !!setCode && (
          <Input
            label="Código de la medalla"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="AR123SB"
            borderRadius="rounded-lg"
          />
        )}
        <Button
          color={qrModalMap[status].color as Color}
          isLoading={loading}
          text={qrModalMap[status].button}
          onClick={handleLink}
        />
        <Button
          text="Cerrar"
          color="white"
          className="font-bold underline"
          onClick={() => {
            setOpenQr(false);
          }}
        />
      </div>
    </Modal>
  );
}
