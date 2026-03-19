"use client";
import Loading from "@/app/components/Loading";
import Metadata from "@/app/components/Metadata";
import NeedLogin from "@/app/components/NeedLogin";
import { AuthContext } from "@/context/AuthContext";
import { api } from "@/config/axios.config";
import { useParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import AddPet from "@/app/qr-pets/components/AddPet";
import { QR } from "@/types/qr.types";
import ViewPet from "../components/ViewPet";

export default function Pet() {
  const param = useParams();
  const qid = param?.id;
  const { userData } = useContext(AuthContext);
  const [qrCode, setQrCode] = useState<QR | null>(null);
  const [loading, setLoading] = useState(true);
  const getValidQrCodes = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/qr/${qid}`);
      setQrCode(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!!qid) {
      getValidQrCodes();
    }
  }, [qid]);

  if (!userData && !qrCode?.petId && !loading) {
    return <NeedLogin qid={qid as string} qrCode={qrCode} />;
  }

  return (
    <div>
      <Metadata
        title={"Escanea y Asocia tu Mascota Rápidamente | SomosBigo"}
        description={
          "Asocia tu mascota con SomosBigo rápidamente. Escanea y registra fácilmente para acceder a alojamiento, guardería, visitas y paseos."
        }
      />

      <div className="min-h-[calc(100vh-7rem)]">
        <Loading isLoading={loading || !qrCode}>
          {qrCode && !qrCode?.petId ? (
            <AddPet id={qrCode.qrId} callback={getValidQrCodes} />
          ) : (
            <ViewPet
              qrCode={qrCode}
              loading={loading}
              callback={getValidQrCodes}
            />
          )}
        </Loading>
      </div>
    </div>
  );
}
