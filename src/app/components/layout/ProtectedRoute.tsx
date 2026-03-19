import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import React, { useContext, useEffect } from "react";
import toast from "react-hot-toast";

// Define un arreglo de patrones de rutas protegidas utilizando expresiones regulares
const protectedRoutesPatterns = [
  /^\/cuidador\/perfil/,
  /^\/cuidador\/configuracion/,
  /^\/cuidador\/tag/,
  /^\/servicios/,
  /^\/perfil/,
  /^\/calificar/,
  /^\/paseos\/reservation/,
  /^\/mis-mascotas/,
  /^\/notificaciones/,
  /^\/search\/.+\/form/,
  /^\/search\/.+\/checkout/,
  /^\/verify-wpp/,
  /^\/wallet/,
  /^\/chats/,
  /^\/simple-orders/,
];

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { authenticated } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();
  const isProtectedRoute = protectedRoutesPatterns.some((pattern) =>
    pattern.test(pathname)
  );

  useEffect(() => {
    if (isProtectedRoute && !authenticated) {
      handleAuthentication();
    }
  }, [authenticated, pathname]);

  const handleAuthentication = async () => {
    const { data } = await api.get("/auth");
    if (!data.resource) {
      toast.error("Necesitas loguearte para avanzar.");
      sessionStorage.setItem("route", pathname);
      router.push(`/auth?hasRoute=true`);
    }
  };

  if (!authenticated && isProtectedRoute) {
    return null;
  }

  return <>{children}</>;
}
