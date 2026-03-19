"use client";
import WelcomeSection from "@/app/components/home/WelcomeSection";
import Metadata from "@/app/components/Metadata";
import Image from "next/image";
import SearchStepper from "./components/home/SearchStepper";
import HeroSection from "./components/home/HeroSection";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [view, setView] = useState<"client" | "keeper">("client");
  const router = useRouter();
  const searchStepperRef = useRef<HTMLDivElement>(null);

  const scrollToSearchStepper = () => {
    if (searchStepperRef.current) {
      searchStepperRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const HERO_SECTION_PROPS = {
    client: {
      benefits: ["Perfiles verificados", "Reseñas de clientes", "Soporte"],
      title: [
        { text: "¿Necesitás guardería o paseo?", color: "primary" },
        { text: "Dejá de depender de familiares o amigos", color: "default" },
      ],
      subtitle:
        "Encontrá de forma rápida y segura cuidadores y paseadores verificados cerca de tu ubicación. Conectá en Somos Bigo",
      primaryButton: {
        text: "Buscar cuidadores",
        onClick: scrollToSearchStepper,
      },
      secondaryButton: {
        text: "Quiero ser cuidador",
        onClick: () => setView("keeper"),
      },
      imageSrc: "/img/mock_cliente.png",
    },
    keeper: {
      benefits: ["Pagos asegurados", "Soporte", "Comunidad"],
      title: [
        { text: "Ofrecé servicios para perros y gatos", color: "primary" },
        { text: "Ganá dinero cuidando mascotas", color: "default" },
      ],
      subtitle:
        "Gestiona tus servicios en un solo lugar: calendario, clientes, chats, pagos, recordatorios y más.",
      primaryButton: {
        text: "Quiero ser cuidador",
        onClick: () => router.push("/cuidador"),
      },
      secondaryButton: {
        text: "Buscar cuidadores",
        onClick: () => setView("client"),
      },
      imageSrc: "/img/mock_cuidador.png",
    },
  };

  return (
    <>
      <Metadata
        title="Cuidadores de Mascotas en Argentina | SomosBigo"
        description="Encuentra los mejores cuidadores de mascotas en Argentina en SomosBigo. Reserva servicios de alojamiento o paseos para tu mascota en línea."
      />
      <HeroSection
        imageSrc={HERO_SECTION_PROPS[view].imageSrc}
        primaryColor={view === "client" ? "primary" : "secondary"}
        primaryButton={HERO_SECTION_PROPS[view].primaryButton}
        secondaryButton={HERO_SECTION_PROPS[view].secondaryButton}
        benefits={HERO_SECTION_PROPS[view].benefits}
        title={HERO_SECTION_PROPS[view].title}
        subtitle={HERO_SECTION_PROPS[view].subtitle}
      />
      <div
        ref={searchStepperRef}
        style={{
          scrollMarginTop: "80px",
        }}
        className="bg-cover bg-center bg-no-repeat sm:bg-[url('/home-banner.png')] max-h-full min-h-[calc(100vh-5rem)] flex flex-col"
      >
        <div className="pt-8 sm:pt-16 h-full sm:flex flex-col relative hidden">
          <h1 className="text-center text-lg text-balance w-4/5 md:w-full mx-auto md:text-2xl py-8 text-white px-4 lg:text-4xl font-semibold font-bold z-10">
            Busca al cuidador ideal para tu mascota
          </h1>
          <Image
            src={"/home-banner.png"}
            alt="Banner"
            width={500}
            height={500}
            className="absolute left-0 top-0 sm:hidden w-full object-cover"
          />
        </div>
        <div className="relative block sm:hidden">
          <h1 className="absolute inset-0 flex items-center justify-end text-center text-xl text-balance w-2/3 md:w-full mx-auto md:text-2xl text-white px-4 lg:text-4xl font-semibold font-bold z-10">
            Busca al cuidador ideal para tu mascota
          </h1>
          <Image
            src={"/home-banner.png"}
            alt="Banner"
            width={500}
            height={500}
            className="left-0 top-0 sm:hidden w-full object-cover"
          />
        </div>
        <div>
          <SearchStepper />
        </div>
      </div>

      <WelcomeSection />
    </>
  );
}
