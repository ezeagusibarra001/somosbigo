"use client";
import React, { useContext, useState } from "react";
import CardModal from "@/app/components/CardModal";
import Button from "@/app/components/Button";
import Divider from "../components/Divider";
import Input from "../components/Input";
import { ArrowLeftIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import ProvidersButton, { Provider } from "./components/ProvidersButton";
import { formatCooldown } from "@/utils/app/numbers";
import OtpInput from "../verify-wpp/components/OtpInput";
import { useCoolDown } from "@/hooks/useCoolDown";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "./context/UserContext";
import toast from "react-hot-toast";
import Metadata from "../components/Metadata";
import TerminosCTA from "./components/TerminosCTA";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import Modal from "../components/Modal";
import { useApp } from "@/context/AppContext";

export default function Ingresar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const PROVIDER = searchParams.get("provider");
  const AUTH_ERROR = searchParams.get("error");
  const HAS_ROUTE = searchParams.get("hasRoute");
  // INIT STATES
  const { aboutUser, handleChange } = useUser();
  const [logInStep, setLogInStep] = useState<"init" | "otp">("init");
  const [loading, setLoading] = useState(false);
  // OTP STATES
  const { resendCooldown, setResendCooldown } = useCoolDown();
  const [otpError, setOtpError] = useState(false);
  const [otp, setOtp] = useState("");
  const { setAuthenticated } = useContext(AuthContext);
  const { locale } = useApp();
  // ERROR MODAL
  const [openErrorModal, setOpenErrorModal] = useState(!!AUTH_ERROR);
  //METHODS
  const handleSubmitSendOTP = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!aboutUser?.email || !emailRegex.test(aboutUser.email)) {
      toast.error("Por favor, ingresa un correo electrónico válido");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth", {
        email: aboutUser.email.trim(),
      });
      localStorage.setItem("userId", data.resource.userId);
      setLogInStep("otp");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitVerifyOTP = async () => {
    try {
      setLoading(true);
      const state = JSON.stringify({
        route: HAS_ROUTE === "true" ? sessionStorage.getItem("route") : "",
        origin: window.location.origin,
      });
      const { data } = await api.post(
        `/auth/verify?state=${encodeURIComponent(state)}`,
        {
          code: +otp,
          userId: localStorage.getItem("userId"),
        }
      );
      if (data.redirectUrl) {
        setAuthenticated(true);
        router.push(data.redirectUrl);
      }
    } catch (error) {
      console.error(error);
      setOtpError(true);
    } finally {
      setLoading(false);
    }
  };

  function isEmbeddedBrowser() {
    const userAgent = window.navigator.userAgent || "";

    // Lista de navegadores "normales"
    const normalBrowsers = [
      /Chrome/i,
      /Firefox/i,
      /Safari/i,
      /Edge/i,
      /Opera/i,
      /SamsungBrowser/i,
    ];

    // Lista de patrones que indican que es un navegador embebido
    const embeddedPatterns = [
      /WebView/i, // Genérico de WebView
      /FBAN|FBAV/i, // Facebook
      /Instagram/i, // Instagram
      /Line/i, // LINE
      /Snapchat/i, // Snapchat
    ];

    // Verificar si es un navegador normal
    const isNormalBrowser = normalBrowsers.some((browser) =>
      browser.test(userAgent)
    );

    // Verificar si el User-Agent indica un navegador embebido
    const isWebView = embeddedPatterns.some((pattern) =>
      pattern.test(userAgent)
    );

    // Si no es un navegador normal, está en un iframe, o es un WebView, se considera embebido
    return !isNormalBrowser || isWebView || window.self !== window.top;
  }

  function detectPlatform() {
    const userAgent =
      navigator.userAgent ||
      navigator.vendor ||
      (window as Window & { opera?: string }).opera ||
      "";
    if (/android/i.test(userAgent)) {
      return "android";
    } else if (
      /iPad|iPhone|iPod/.test(userAgent) &&
      !(window as Window & { MSStream?: unknown }).MSStream
    ) {
      return "ios";
    }
    return "unknown";
  }

  const handleLogInWithProvider = async (provider: Provider) => {
    try {
      setLoading(true);
      const state = JSON.stringify({
        route: HAS_ROUTE === "true" ? sessionStorage.getItem("route") : "",
        origin: window.location.origin,
        country: locale,
      });

      if (isEmbeddedBrowser()) {
        const platform = detectPlatform();
        if (platform === "android") {
          // Intent para Android
          const intentUrl = `intent://${window.location.href.replace("https://", "")}#Intent;scheme=https;package=com.android.chrome;end`;
          window.location.href = intentUrl;
        } else if (platform === "ios") {
          window.location.href = "x-safari-" + window.location.href;
        } else {
          // Desconocido o no compatible
          alert(
            `Parece que estás usando un navegador integrado. Por favor, copia este enlace y ábrelo en tu navegador predeterminado:\n\n${window.location.href}`
          );
        }
      } else {
        window.location.href = `${process.env.NEXT_PUBLIC_AWS_API_URL}/auth/${provider}?state=${encodeURIComponent(state)}`;
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const LOG_IN_STEPPER_MAP = {
    init: {
      header: (
        <h3
          id="welcome-auth"
          className="text-primary-800 font-bold text-xl text-center"
        >
          ¡Bienvenido a SomosBigo!
        </h3>
      ),
      footer: (
        <div className="w-full text-center flex items-center flex-col gap-4 font-regular">
          <Button
            data-testid="send-otp"
            disabled={!aboutUser?.email || loading}
            isLoading={loading}
            text="Ingresar"
            onClick={handleSubmitSendOTP}
          />
          <TerminosCTA />
        </div>
      ),
      children: (
        <div className="flex flex-col gap-3 w-full items-center font-regular">
          <ProvidersButton
            provider={"google"}
            onClick={handleLogInWithProvider}
          />
          <div className="flex w-full items-center gap-4">
            <Divider />
            <span>o</span>
            <Divider />
          </div>
          <ProvidersButton
            provider={"facebook"}
            onClick={handleLogInWithProvider}
          />
          <div className="flex w-full items-center gap-4">
            <Divider />
            <span>o</span>
            <Divider />
          </div>
          <Input
            data-testid="email-input"
            label="Correo electrónico"
            value={aboutUser?.email}
            type="email"
            placeholder="martin@gmail.com"
            onChange={(e) => handleChange({ email: e.target.value })}
            prefixIcon={<EnvelopeIcon className="w-5 h-5 text-grey-300" />}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmitSendOTP();
              }
            }}
          />
        </div>
      ),
    },
    otp: {
      header: (
        <div className="relative flex flex-col gap-4">
          <button
            className="md:absolute top-0 left-0"
            onClick={() => {
              if (!loading) setLogInStep("init");
            }}
          >
            <ArrowLeftIcon className="w-6 h-6 text-primary-900" />
          </button>
          <h3 className="text-primary-800 font-bold text-center text-xl">
            Te hemos enviado un email
          </h3>
          <p className="text-grey-500 font-regular text-center">
            Ingresa el código de seguridad que hemos enviado al{" "}
            {aboutUser?.email}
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
                onClick={() => setResendCooldown(60)}
                className={`text-primary-500 underline cursor-pointer ${resendCooldown > 0 ? "opacity-50 pointer-events-none" : ""}`}
              >
                Reenviar código
              </span>
            </p>
          )}

          <Button
            data-testid="submit-otp"
            disabled={!otp || loading}
            text="Verificar codigo"
            onClick={handleSubmitVerifyOTP}
            isLoading={loading}
          />
        </div>
      ),
      children: (
        <OtpInput error={otpError} length={5} onChange={(otp) => setOtp(otp)} />
      ),
    },
  };

  return (
    <>
      <Metadata
        title={"Accede a tu Cuenta | SomosBigo: Ayuda para Acceder"}
        description={
          "Inicia sesión en SomosBigo para gestionar servicios de cuidado de mascotas. Conecta con los mejores cuidadores en Argentina y reserva fácilmente en línea."
        }
      />
      <div className="min-h-[calc(100vh-5rem)] bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-left relative overflow-hidden">
        <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
        <CardModal
          header={LOG_IN_STEPPER_MAP[logInStep].header}
          footer={LOG_IN_STEPPER_MAP[logInStep].footer}
        >
          {LOG_IN_STEPPER_MAP[logInStep].children}
        </CardModal>
      </div>
      <Modal open={openErrorModal} setOpen={setOpenErrorModal} noButton>
        <div className="flex flex-col gap-4">
          <h3 className="text-primary-800 font-bold text-center text-xl">
            ¡Ups! Ha ocurrido un error
          </h3>
          <p className="text-grey-500 font-regular text-center">
            Ha ocurrido un error al intentar ingresar con {PROVIDER}
          </p>
          <Button
            text="Volver a intentar"
            onClick={() => {
              setOpenErrorModal(false);
            }}
          />
        </div>
      </Modal>
    </>
  );
}
