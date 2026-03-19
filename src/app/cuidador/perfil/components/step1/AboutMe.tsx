import TextArea from "@/app/components/TextArea";
import React from "react";
import { useKeeper } from "../../context/KeeperContext";
import KeeperPhotos from "./KeeperPhotos";
import { AboutYouSchema } from "../../schemas/aboutYouSchema";

export default function AboutMe({
  errors,
}: {
  errors: Partial<Record<keyof AboutYouSchema, string>>;
}) {
  const { aboutYou, handleChange } = useKeeper();
  return (
    <div className="md:col-span-4 grid grid-flow-row gap-4 md:grid-cols-2 md:gap-8">
      <p className="font-regular md:col-span-2">
        Agrega algunas fotos junto a mascotas para mostrar el cariño que les
        das. Si es posible, incluí fotos cuidando o paseándolos
      </p>
      <div className="col-span-full">
        <KeeperPhotos state={"aboutYou"} />
        <p className="text-xs text-red-500 mt-1">{errors.keeperPhotos}</p>
      </div>
      <div>
        <TextArea
          label="Descripción de la zona en la que ofreces el servicio"
          placeholder="Ej: Estoy ubicado cerca del parque... por lo que es especial para que tus mascotas jueguen, pasen tiempo al aire libre y hagan amigos!"
          onChange={(event) =>
            handleChange("aboutYou", { aboutService: event.target.value })
          }
          value={aboutYou?.aboutService || ""}
          rows={5}
          error={!!errors.aboutService}
          errorMessage={errors.aboutService}
        ></TextArea>
      </div>
      <div>
        <TextArea
          label="Danos una descripción sobre ti para agregar en tu perfil"
          placeholder="Apasionado por perros y gatitos. Hace mas de 10 años que tengo afición por pasear y cuidar mascotas."
          onChange={(event) =>
            handleChange("aboutYou", { aboutMe: event.target.value })
          }
          value={aboutYou?.aboutMe}
          rows={5}
          error={!!errors.aboutMe}
          errorMessage={errors.aboutMe}
        ></TextArea>
      </div>
    </div>
  );
}
