import "@/styles/globals.css";
import Layout from "@/app/components/layout/Layout";
import { Toaster } from "react-hot-toast";
import "react-datepicker/dist/react-datepicker.css";
import "react-tooltip/dist/react-tooltip.css";
import "react-international-phone/style.css";
// import { GoogleTagManager } from "@next/third-parties/google";
import { Poppins } from "next/font/google";
import { Locale } from "@/constants/Global";
import LocaleGuard from "./components/layout/LocaleGuard";
import { Suspense } from "react";

const poppins = Poppins({
  weight: ["400"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Conecta con Cuidadores de Mascotas en Argentina | SomosBigo",
  description:
    "Encuentra cuidadores confiables para tus mascotas en Argentina con SomosBigo. Reserva servicios de alojamiento, guardería, paseos y más de forma segura.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale: Locale = "ar";
  return (
    <html lang={locale}>
      {/* GTM comentado temporalmente para test
      {process.env.NODE_ENV === "production" && (
        <GoogleTagManager gtmId="GTM-KNLXHMT6" />
      )} */}
      <body className={poppins.className}>
        <Suspense fallback={null}>
          <LocaleGuard locale={locale}>
            <Layout locale={locale}>{children}</Layout>
          </LocaleGuard>
        </Suspense>
        <Toaster position="top-center" reverseOrder={false} />
      </body>
    </html>
  );
}
