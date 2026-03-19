import React, { useEffect } from "react";
import RegisterCard from "./step5/RegisterCard";
import Container from "./Container";
import { useKeeper } from "../context/KeeperContext";
import {
  randomNumberRating,
  randomNumberServices,
} from "@/utils/app/keepers/host";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";

export default function LastStep() {
  const { aboutYou, handleChange, loading, setLoading } = useKeeper();
  const { data, isError, isLoading } = useKeeperRegister("about-you");

  useEffect(() => {
    if (data && !isError) {
      handleChange("aboutYou", data.resource);
      setLoading(false);
    }
  }, [data]);

  if (!aboutYou) {
    return (
      <Container
        isLoading={true}
        skeletonQty={3}
        variant="secondary"
        title={"Estás a punto de finalizar: Así se vería tu perfil."}
      >
        <div></div>
      </Container>
    );
  }

  return (
    <Container
      isLoading={loading || isLoading || !aboutYou}
      variant="secondary"
      title={"Estás a punto de finalizar: Así se vería tu perfil."}
    >
      <RegisterCard
        name={aboutYou?.firstName || ""}
        lastname={aboutYou?.lastName || ""}
        city={aboutYou?.locality || ""}
        country={aboutYou?.province || ""}
        description={aboutYou?.aboutMe || ""}
        servicesNumber={randomNumberServices().toString()}
        rating={randomNumberRating().toString()}
        imgProfile={
          typeof aboutYou?.image === "string"
            ? aboutYou.image
            : URL.createObjectURL(aboutYou?.image as File)
        }
        images={
          aboutYou?.keeperPhotos.map((kp) =>
            typeof kp.image === "string"
              ? kp.image
              : URL.createObjectURL(kp?.image as File)
          ) || []
        }
      />
    </Container>
  );
}
