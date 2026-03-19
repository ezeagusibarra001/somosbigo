import Mascota1Mobile from "@/../public/Vectores/empresas/mascota1.svg";
import Mascota2Mobile from "@/../public/Vectores/empresas/mascota2.svg";
import Mascota3Mobile from "@/../public/Vectores/empresas/mascota3.svg";
import Mascota1Desktop from "@/../public/Vectores/empresas/mascota1desktop.svg";
import Mascota2Desktop from "@/../public/Vectores/empresas/mascota2desktop.svg";
import Mascota3Desktop from "@/../public/Vectores/empresas/mascota3desktop.svg";
import { useIsMobile } from "@/hooks/useIsMobile";
import PetCard from "@/app/empresas/components/PetCard";

const CARDS_DATA = [
  {
    title: "Packs Exclusivos",
    text: "Contamos con cuatro packs pensados para el bienestar de tus empleados y sus mascotas.",
    buttonText: "",
  },
  {
    title: "Todo el mundo se beneficia con SomosBigo",
    text: "Asociarse con SomosBigo brinda a las empresas la oportunidad de mejorar el bienestar de sus empleados y sus mascotas, aumentando su satisfacción.",
    inverted: true,
  },
  {
    title: "Beneficios para todos tus empleados",
    text: "Packs de beneficios a precios accesibles para todos.",
  },
];

export default function PetsCards() {
  const isMobile = useIsMobile();

  const images = isMobile
    ? [Mascota1Mobile, Mascota2Mobile, Mascota3Mobile]
    : [Mascota1Desktop, Mascota2Desktop, Mascota3Desktop];

  return (
    <div className={isMobile ? "overflow-x-auto scrollbar-hide" : ""}>
      <div className={isMobile ? "flex py-8" : "flex flex-col gap-10 p-10"}>
        {CARDS_DATA.map((info, index) => (
          <PetCard
            key={index}
            title={info.title}
            text={info.text}
            inverted={info.inverted}
            image={images[index]}
            buttonText={info.buttonText}
          />
        ))}
      </div>
    </div>
  );
}
