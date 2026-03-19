import Connect from "@/app/components/Connect";
export default function Hero() {
  const HERO_DATA = {
    TITLE: "Cuidá mascotas y generá ingresos en tus tiempos libres",
    SUBTITLE:
      "Disfrutá la compañía de las mascotas  y ofrecé los servicios que mejor se adapten a tu estilo de vida.",
    BUTTON: "Quiero ser cuidador",
  };
  return (
    <div className="mx-auto w-full px-4 sm:px-0 sm:w-4/5 flex flex-col gap-6 mt-24 b-r">
      <h1 className="text-white text-4xl font-semibold">{HERO_DATA.TITLE}</h1>
      <h2 className="text-white text-xl font-light">{HERO_DATA.SUBTITLE}</h2>
      <div className="w-full md:w-1/3">
        <Connect
          text={HERO_DATA.BUTTON}
          href="/cuidador/perfil"
          target="_self"
        />
      </div>
    </div>
  );
}
