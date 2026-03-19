"use client";

import { useEffect } from "react";
import Icon from "./components/Icon";
import Button from "./components/Button";
import Connect from "./components/Connect";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { api } from "@/config/axios.config";
import Metadata from "./components/Metadata";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();

  const handleError = async (html: string) => {
    try {
      if (process.env.NODE_ENV === "production") {
        const res = await api.post(
          "/send-email",
          {
            to: "bigo.app.contacto@gmail.com",
            subject: "ERROR",
            text: "",
            html,
          },
          {
            headers: {
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN_ADMIN}`,
            },
          }
        );
        console.log(res);
      }
    } catch (error) {
      console.error(error);
    } finally {
      throw error;
    }
  };

  useEffect(() => {
    const currentTime = new Date().toLocaleString();
    const userAgent = navigator.userAgent;
    const emailBody = `
      <h2>Error Report</h2>
      <p><strong>Time:</strong> ${currentTime}</p>
      <p><strong>Error Message:</strong> ${error.message}</p>
      <p><strong>Route:</strong> ${pathname}</p>
      <p><strong>User Agent:</strong> ${userAgent}</p>
      <p><strong>Stack Trace:</strong></p>
      <pre>${error.stack}</pre>
    `;

    // Log the error to an error reporting service
    console.error("Error:", error);
    console.error("Pathname:", pathname);

    // You can replace this with a function that sends the email
    console.log("Email Body HTML:", emailBody);
    handleError(emailBody);
  }, [error, pathname]);

  return (
    <>
      <Metadata
        title={"Página No Encontrada - SomosBigo | Cuidadores de Mascotas"}
        description={
          "La página que buscas no está disponible en SomosBigo. Encuentra cuidadores de mascotas en Argentina y reserva servicios de alojamiento, paseos y más."
        }
      />
      <div className="min-h-[calc(100vh-8rem)] py-4 flex flex-col gap-6 justify-center items-center text-center">
        <div>
          <p className="text-primary-500 font-bold text-4xl">¡Oops!</p>
          <p className="text-gray-700 text-xl">Algo salió mal</p>
        </div>
        <div className="h-52 bg-no-repeat bg-contain bg-center">
          <Icon name="caca" />
        </div>
        <p className="text-gray-700 text-xl font-bold">¿Qué hacer?</p>
        <div className="w-4/5 mx-auto">
          <p className="text-grey-500 text-sm">
            Recarga la página o vuelve a intentarlo más tarde.
          </p>
          <p className="text-grey-500 text-sm">
            Si el problema persiste, visita{" "}
            <Link
              className="text-blue underline"
              href={"https://www.somosbigo.com"}
            >
              nuestra web
            </Link>{" "}
            desde incógnito o <span className="font-bold">contáctanos</span>.
          </p>
          <p className="text-grey-500 text-sm mt-4">
            <span className="font-bold">Error:</span> {error.message}
          </p>
          <p className="text-grey-500 text-sm">
            <span className="font-bold">Ruta:</span> {pathname}
          </p>
          <p className="text-grey-500 text-sm mt-4">
            Envía una captura de pantalla de este mensaje si nos contactas.
          </p>
        </div>
        <div className="w-1/2 flex flex-col md:flex-row gap-4">
          <Button onClick={() => reset()} text="Recargar" variant="secondary" />
          <Connect text="Contáctanos" href={`https://wa.me/5491160569271`} />
        </div>
      </div>
    </>
  );
}
