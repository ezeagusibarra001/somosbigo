"use client";
import Landing from "@/app/components/layout/Landing";
import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import AuthProvider from "@/context/AuthContext";
import { UIContextProvider } from "@/context/UIContext";
import { AppContextProvider } from "@/context/AppContext";
import ProtectedRoute from "./ProtectedRoute";
import { usePathname } from "next/navigation";
import { api } from "@/config/axios.config";
import { Locale, LOCALES } from "@/constants/Global";
import SelectCountry from "./SelectCountry";
import ProtectedRegionalRoutes from "./ProtectedRegionalRoutes";
import { SearchFormContextProvider } from "@/context/SearchFormContext";
import Container from "./Container";

interface LayoutProps {
  children: React.ReactNode;
  locale: Locale;
}

export default function Layout({ children, locale }: LayoutProps) {
  const pathname = usePathname();
  const noFooterPath = ["search", "agenda", "chats"];
  // const noCountrySelectorPath = ["qr-pets", "auth"];
  const noCountrySelectorPath: string[] = [];
  const [isMaintenance, setIsMaintenance] = useState(false);
  const hideFooter = noFooterPath.some((path) =>
    pathname.startsWith(`/${path}`)
  );

  useEffect(() => {
    async function checkMaintenance() {
      try {
        const response = await api.get("/maintenance");
        setIsMaintenance(response.data.resource);
      } catch (error) {
        console.error("Error checking maintenance status:", error);
      }
    }

    checkMaintenance();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isMaintenance) {
    return <Landing />;
  }

  if (
    locale === LOCALES.global &&
    !noCountrySelectorPath.some((path) => pathname.startsWith(`/${path}`))
  ) {
    return (
      <>
        <SelectCountry />
        <Footer />
      </>
    );
  }

  return (
    <AuthProvider>
      <AppContextProvider locale={locale}>
        <UIContextProvider>
          <SearchFormContextProvider>
            <Container>
              <div className="pb-20">
                <Nav />
              </div>
              <ProtectedRoute>
                <ProtectedRegionalRoutes locale={locale}>
                  {children}
                </ProtectedRegionalRoutes>
              </ProtectedRoute>
              {!hideFooter && <Footer />}
            </Container>
          </SearchFormContextProvider>
        </UIContextProvider>
      </AppContextProvider>
    </AuthProvider>
  );
}
