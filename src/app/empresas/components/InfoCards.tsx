"use client";
import React from "react";
import InfoCard from "@/app/empresas/components/InfoCard";
import Smiling from "@/../public/Vectores/empresas/smiling-face.svg";
import Grinning from "@/../public/Vectores/empresas/grinning-face.svg";
import Sunglasses from "@/../public/Vectores/empresas/sunglasses.svg";
import Dizzy from "@/../public/Vectores/empresas/dizzy.svg";
import Ticket from "@/../public/Vectores/empresas/ticket.svg";
import TopArrow from "@/../public/Vectores/empresas/top-arrow.svg";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Props {
  section: "BENEFITS" | "IMPLEMENTATION";
}

const BENEFITS_DATA = [
  {
    image: Smiling,
    title: "Mejora del ambiente laboral",
    description:
      "Cuidando a las mascotas de tus empleados, demostras interés por su bienestar y tranquilidad.",
  },
  {
    image: Grinning,
    title: "Reducción del estrés",
    description:
      "Saber que sus mascotas están siendo atendidas puede traducirse en una mayor productividad.",
  },
  {
    image: Dizzy,
    title: "Diferenciación como empleador",
    description:
      "Ofrecer beneficios como el cuidado de mascotas puede ayudar a tu empresa a destacarse.",
  },
  {
    image: Ticket,
    title: "Cupones exclusivos",
    description:
      "Gracias a SomosBigo para empresas tus empleados pueden acceder a cupones de descuentos exclusivos.",
  },
  {
    image: TopArrow,
    title: "Imagen positiva",
    description:
      "Puede mejorar la percepción pública de tu empresa, lo que a su vez puede atraer a clientes que valoran este tipo de compromiso.",
  },
  {
    image: Sunglasses,
    title: "Facilidad de gestión",
    description:
      "Ofrecemos herramientas para realizar reservas y hacer seguimiento del uso de los servicios.",
  },
];

const IMPLEMENTATION_DATA = [
  {
    number: "1",
    title: "Contáctanos",
    description:
      "Rellena el formulario para que podamos saber más sobre tu empresa.",
  },
  {
    number: "2",
    title: "Pedí presupuesto",
    description: "Te enviamos un presupuesto acorde al tamaño de tu empresa.",
  },
  {
    number: "3",
    title: "Inicia tu camino",
    description: "Empieza tu camino junto a SomosBigo.",
  },
];

const InfoCards = ({ section }: Props) => {
  const isMobile = useIsMobile();

  return (
    <div className={isMobile ? "overflow-x-auto scrollbar-hide" : ""}>
      <div
        className={
          isMobile
            ? "flex py-8"
            : "flex gap-10 py-10 px-20 xl:px-36 flex-wrap justify-center"
        }
      >
        {section == "BENEFITS"
          ? BENEFITS_DATA.map((item, index) => (
              <div
                key={item.title}
                className={`flex-none ${
                  isMobile ? "w-full min-w-[85vw]" : "w-96"
                }  px-6`}
              >
                <InfoCard
                  key={index}
                  image={item.image}
                  title={item.title}
                  description={item.description}
                />
              </div>
            ))
          : IMPLEMENTATION_DATA.map((item, index) => (
              <div
                key={item.title}
                className={`flex-none ${
                  isMobile ? "w-full min-w-[85vw]" : "w-96 flex-wrap"
                }  px-6`}
              >
                <InfoCard
                  key={index}
                  number={item.number}
                  title={item.title}
                  description={item.description}
                />
              </div>
            ))}
      </div>
    </div>
  );
};

export default InfoCards;
