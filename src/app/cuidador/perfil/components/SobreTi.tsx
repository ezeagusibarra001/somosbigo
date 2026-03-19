import React, { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";
import Container from "./Container";
import PersonalData from "./step1/PersonalData";
import KeeperPlace from "./step1/KeeperPlace";
import AboutMe from "./step1/AboutMe";
import { useKeeper } from "../context/KeeperContext";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";
import { aboutYouSchema } from "../schemas/aboutYouSchema";
import { useValidate } from "@/hooks/keepers/useValidate";
import { useApp } from "@/context/AppContext";

export default function SobreTi() {
  const isMobile = useIsMobile();
  const { handleChange, loading, aboutYou, setDisabled, setLoading } =
    useKeeper();
  const { data, isError, isLoading } = useKeeperRegister("about-you");
  const { locale } = useApp();
  const { errors, handleValidation } = useValidate(
    aboutYouSchema(locale),
    aboutYou
  );
  useEffect(() => {
    if (!aboutYou) return;
    const pass = handleValidation(aboutYou);
    setDisabled(!pass);
  }, [aboutYou]);

  useEffect(() => {
    if (data && !isError) {
      handleChange("aboutYou", data.resource);
      setLoading(false);
    }
  }, [data]);

  return (
    <div>
      <h4 className="font-bold text-2xl text-primary-800 text-center hidden md:block">
        Armemos tu perfil
      </h4>
      <Container
        isLoading={isLoading || loading}
        title={isMobile ? "Armemos tu perfil" : "Información personal básica"}
        subtitle={
          "Bríndanos información básica para comenzar a trabajar con nosotros."
        }
      >
        <PersonalData errors={errors} />
      </Container>
      <Container
        isLoading={isLoading || loading}
        title={"¿Dónde prestarás los servicios?"}
        subtitle={
          "Para que la dirección sea válida, escríbela como aparece en el campo de texto y selecciona la opción correspondiente."
        }
      >
        <KeeperPlace errors={errors} />
      </Container>
      <Container
        isLoading={isLoading || loading}
        title={"Acerca de ti"}
        subtitle={
          "Ten en cuenta que esta información se verá reflejada en tu perfil de cuidador."
        }
      >
        <AboutMe errors={errors} />
      </Container>
    </div>
  );
}
