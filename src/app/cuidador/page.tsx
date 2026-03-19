"use client";
import React, { useRef } from "react";
import {
  BanknotesIcon,
  ClockIcon,
  HeartIcon,
  HomeIcon,
  NewspaperIcon,
} from "@heroicons/react/24/outline";
import smoothScrollToElement from "@/utils/app/movement";
import Metadata from "@/app/components/Metadata";
import Hero from "@/app/cuidador/components/Hero";
import ShapeDivider from "@/app/cuidador/components/ShapeDivider";
import { AnimatedArrow } from "@/app/cuidador/components/animatedArrow/AnimatedArrow";
import Icon from "@/app/components/Icon";
import Connect from "@/app/components/Connect";

const SCROLL_DURATION_TIME = 800;

export default function Cuidador() {
  const sec2Ref = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (sec2Ref.current?.offsetTop) {
      smoothScrollToElement(
        SCROLL_DURATION_TIME,
        sec2Ref.current?.offsetTop - 79
      );
    }
  };

  return (
    <>
      <Metadata
        title={"Conviértete en un Cuidador de mascotas | SomosBigo"}
        description={
          "Conviértete en un cuidador de mascotas en SomosBigo. Regístrate hoy para empezar a ganar dinero cuidando a las mascotas que amas."
        }
      />

      <div className="h-[calc(100vh)] flex items-center container-img">
        <div className="bg-cover bg-bottom bg-no-repeat bg-[url('../../public/img/landing-cuidador.png')] mx-auto w-full">
          <div className="bg-black bg-opacity-30 h-screen relative flex flex-col justify-center items-center hero-container">
            <Hero />
            <AnimatedArrow onClick={handleScroll} />
            <ShapeDivider />
          </div>
        </div>
      </div>

      <div
        ref={sec2Ref}
        className="flex flex-col justify-center min-h-screen pt-20 sm:pt-10 md:pt-0 lg:mt-5"
      >
        <div className="mx-auto w-full px-4 sm:px-0 sm:w-4/5 flex flex-col gap-6">
          <h2 className="text-5xl font-semibold">Viví la experiencia Biger</h2>
        </div>
        <div className="mx-auto w-full px-4 sm:px-0 sm:w-4/5 gap-6 py-8 grid grid-cols-1 sm:grid-cols-3">
          <Card
            icon={<BanknotesIcon className="w-10 h-10 text-black" />}
            title={"Establecé tus propias tarifas"}
            subtitle={"Vos decidís cuánto cobrar por tus servicios."}
          />
          <Card
            icon={<ClockIcon className="w-10 h-10 text-black" />}
            title={"Cuidá cuándo estés disponible"}
            subtitle={"Elegí los horarios en los que podés cuidar o pasear."}
          />
          <Card
            icon={<NewspaperIcon className="w-10 h-10 text-black" />}
            title={"Te acompañamos en todo momento"}
            subtitle={
              "Tendrás material informativo para que tus servicios como Biger sean todo un éxito."
            }
          />

          <Card
            icon={<HomeIcon className="w-10 h-10 text-black" />}
            title={"Hacelos sentir como en casa"}
            subtitle={
              "Cuando una mascota se separa de sus dueños, pueden sentirse tristes. Ofrecé un espacio seguro y lleno de amor."
            }
          />
          <Card
            icon={
              <div className="w-10 h-10 text-black">
                <Icon name="walkingDog" className="stroke-black" />
              </div>
            }
            title={"Ofrecé el servicio ideal para vos"}
            subtitle={
              "Elegí entre alojar mascotas en tu hogar, guardería o pasear perros."
            }
          />
          <Card
            icon={<HeartIcon className="w-10 h-10 text-black" />}
            title={"Una experiencia única"}
            subtitle={"Disfrutá momentos especiales con las mascotas."}
          />
        </div>

        <div className="flex flex-col gap-10 justify-center items-center py-12 px-4">
          <h3 className="text-2xl font-semibold">¿Comenzamos?</h3>
          <div className="w-full md:w-1/3">
            <Connect
              text="Quiero ser cuidador"
              href="/cuidador/perfil"
              target="_self"
            />
          </div>
        </div>
      </div>
    </>
  );
}

const Card = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="flex flex-col gap-4 p-4 border border-gray/50 rounded-lg">
      {icon}
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-sm text-grey">{subtitle}</p>
    </div>
  );
};
