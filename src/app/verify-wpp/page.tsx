"use client";
import React, { useContext, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/app/components/Button";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import CardModal from "../components/CardModal";
import OtpInput from "./components/OtpInput";
import Icon from "../components/Icon";
import PhoneInput from "../components/PhoneInput";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import LoadingWrapper from "../components/LoadingWrapper";
import { formatCooldown } from "@/utils/app/numbers";
import { useCoolDown } from "@/hooks/useCoolDown";
import Metadata from "../components/Metadata";

type Steps = 0 | 1 | 2;

export default function VerifyWpp() {
  const { userData, getUserData } = useContext(AuthContext);
  const searchParams = useSearchParams();
  const route = searchParams.get("route");
  const cta = searchParams.get("cta");
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<Steps>(0);
  const [loading, setLoading] = useState(false);
  const { resendCooldown, setResendCooldown } = useCoolDown();
  const [otpError, setOtpError] = useState(false);

  useEffect(() => {
    if (userData?.verifiedPhone) {
      setStep(2);
    }
  }, [userData]);

  const handleResendCode = async () => {
    if (resendCooldown > 0) return;
    try {
      setLoading(true);
      await api.post("/auth/verificationCode", { phone });
      setStep(1);
      setResendCooldown(120);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendVerificationCode = async () => {
    try {
      setLoading(true);
      await api.post("/auth/verificationCode", { phone });
      setStep(1);
      setResendCooldown(120);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    try {
      setLoading(true);
      setOtpError(false);
      await api.post("/auth/verifyCode", {
        code: parseInt(otp),
      });
      setStep(2);
    } catch (error) {
      console.error(error);
      setOtpError(true);
    } finally {
      await getUserData();
      setLoading(false);
    }
  };

  const VERIFY_MAP_STEPPER = {
    0: {
      header: (
        <h3 className="text-primary-800 font-bold text-xl">
          Verifica tu numero cuenta de WhatsApp
        </h3>
      ),
      footer: (
        <div className="ml-auto min-w-28">
          <Button
            disabled={!phone || loading}
            isLoading={loading}
            text="Enviar codigo"
            onClick={handleSendVerificationCode}
          />
        </div>
      ),
      children: (
        <>
          <p className="text-grey-500 font-regular">
            Ingresa tu numero telefónico para que podamos enviarte un código de
            verificación.
          </p>
          <PhoneInput
            value={phone}
            onChange={(phone) => {
              setPhone(phone);
            }}
          />
        </>
      ),
    },
    1: {
      header: (
        <div className="relative flex flex-col gap-4">
          <button
            className="md:absolute top-0 left-0"
            onClick={() => setStep(0)}
          >
            <ArrowLeftIcon className="w-6 h-6 text-primary-900" />
          </button>
          <h3 className="text-primary-800 font-bold text-center text-xl">
            Te hemos enviado un WhatsApp
          </h3>
          <p className="text-grey-500 font-regular text-center">
            Ingresa el código de seguridad que hemos enviado al {phone}
          </p>
        </div>
      ),
      footer: (
        <div className="w-full flex flex-col gap-4 items-center">
          {resendCooldown > 0 ? (
            <p className="text-grey-200 font-regular text-base text-center">
              Reenviar código en {formatCooldown(resendCooldown)}
            </p>
          ) : (
            <p className="text-primary-900 font-regular text-base text-center">
              ¿No has recibido el código?{" "}
              <span
                onClick={handleResendCode}
                className={`text-primary-500 underline cursor-pointer ${resendCooldown > 0 ? "opacity-50 pointer-events-none" : ""}`}
              >
                Reenviar código
              </span>
            </p>
          )}

          <Button
            disabled={!otp || loading}
            text="Verificar codigo"
            onClick={handleVerifyCode}
            isLoading={loading}
          />
        </div>
      ),
      children: (
        <OtpInput error={otpError} length={5} onChange={(otp) => setOtp(otp)} />
      ),
    },
    2: {
      header: null,
      footer: (
        <div className="ml-auto">
          <Button
            text={cta ? cta : "Continuar"}
            onClick={() => router.push(route ? route : "/")}
          />
        </div>
      ),
      children: (
        <div className="flex flex-col gap-4 justify-center items-center">
          <div className="w-32 h-32">
            <Icon name="green-tick" />
          </div>
          <h3 className="text-primary-800 font-bold text-center text-xl">
            ¡Tu cuenta ha sido verificada!
          </h3>
          <p className="text-grey-500 font-regular text-left">
            Ya puedes acceder a nuestra plataforma y descubrir nuestros
            servicios para el cuidado de tu mascota. ¡Empieza a explorar ahora!
          </p>
        </div>
      ),
    },
  };

  return (
    <>
      <Metadata
        title={"Verifica tu WhatsApp para Conectar con Cuidadores | SomosBigo"}
        description={
          "Verifica tu número de WhatsApp en SomosBigo para conectarte fácilmente con cuidadores de mascotas en Argentina. Reserva servicios de cuidado para tu mascota."
        }
      />
      <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-left relative overflow-hidden">
        <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
        <CardModal
          header={VERIFY_MAP_STEPPER[step].header}
          footer={VERIFY_MAP_STEPPER[step].footer}
        >
          <LoadingWrapper count={1} loading={!userData}>
            {VERIFY_MAP_STEPPER[step].children}
          </LoadingWrapper>
        </CardModal>
      </div>
    </>
  );
}
