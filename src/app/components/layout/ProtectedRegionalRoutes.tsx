"use client";

import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DOMAINS, ENV, Locale } from "@/constants/Global";
import { AuthContext } from "@/context/AuthContext";
import Modal from "../Modal";
import Button from "../Button";

interface ProtectedRegionalRoutesProps {
  locale: Locale;
  children: React.ReactNode;
}

export default function ProtectedRegionalRoutes({
  locale,
  children,
}: ProtectedRegionalRoutesProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { userData } = useContext(AuthContext);
  const USER_COUNTRY = userData?.country;
  const [open, setOpen] = useState(false);

  // Define las rutas protegidas por dominio
  const protectedRoutesPatterns = [
    /^\/cuidador\/perfil/,
    /^\/cuidador\/tag/,
    /^\/servicios/,
    /^\/perfil/,
    /^\/calificar/,
    /^\/paseos\/reservation/,
    /^\/mis-mascotas/,
    /^\/notificaciones/,
    /^\/search\/.+\/form/,
    /^\/search\/.+\/checkout/,
  ];

  const isProtectedRoute = protectedRoutesPatterns.some((pattern) =>
    pattern.test(pathname)
  );

  useEffect(() => {
    if (!!userData && isProtectedRoute) {
      setOpen(locale !== USER_COUNTRY);
    }
  }, [locale, pathname, router, userData]);

  const handleRedirect = () => {
    const domains = {
      ar: DOMAINS[ENV].ar + pathname,
      mx: DOMAINS[ENV].mx + pathname,
    };
    console.log(ENV);
    router.push(domains[USER_COUNTRY || "ar"]);
  };

  if (!userData) return <>{children}</>;

  return (
    <>
      {children}
      <Modal open={open} setOpen={() => {}} noButton width="xl">
        <div className="p-6 text-center flex flex-col gap-3">
          <h3 className="text-xl font-bold text-primary-800">
            Acceso restringido por región
          </h3>
          <p className="mt-4 text-gray-700">
            Parece que estás intentando acceder desde el dominio{" "}
            <span className="font-bold text-primary-600">
              {locale.toUpperCase()}
            </span>{" "}
            mientras tu cuenta está configurada para{" "}
            <span className="font-bold text-primary-600">
              {USER_COUNTRY?.toUpperCase()}
            </span>
            .
          </p>
          <p className="mt-2 text-gray-600">
            Por favor, utiliza el dominio correspondiente a tu país para
            continuar navegando.
          </p>
          <Button text="Ir al sitio de mi país" onClick={handleRedirect} />
        </div>
      </Modal>
    </>
  );
}
