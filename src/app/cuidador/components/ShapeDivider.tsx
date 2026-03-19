import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";
import waves from "@/../public/Vectores/waves.svg";
import wavesMobile from "@/../public/Vectores/waves-mobile.svg";

export default function ShapeDivider() {
  const isMobile = useIsMobile();

  return (
    <Image
      src={isMobile ? wavesMobile : waves}
      alt="shape"
      width={0}
      height={0}
      style={{ width: "100%", height: "auto", marginBottom: "-5px" }}
    />
  );
}
