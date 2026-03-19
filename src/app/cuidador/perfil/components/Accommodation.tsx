import React, { useEffect } from "react";
import { Steps, useKeeper } from "../context/KeeperContext";
import TextArea from "@/app/components/TextArea";
import Dropdown from "@/app/components/Dropdown";
import Col from "@/app/components/Col";
import Switch from "@/app/components/Switch";
import Container from "./Container";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";
import { LocationType } from "@/types/global.types";
import KeeperPhotos from "./step1/KeeperPhotos";
import { useValidate } from "@/hooks/keepers/useValidate";
import { accommodationSchema } from "../schemas/accommodationSchema";
import { usePets } from "@/app/mis-mascotas/context/PetContext";
import Card from "@/app/mis-mascotas/components/Card";

export default function Accommodation() {
  const { pets, loading } = usePets();

  const { setActiveTab, handleChange, accommodation, setDisabled, setLoading } =
    useKeeper();
  const { data, isError, isLoading } = useKeeperRegister("accommodation");
  const { errors, handleValidation } = useValidate(
    accommodationSchema,
    accommodation
  );

  useEffect(() => {
    if (!accommodation) return;
    const pass = handleValidation(accommodation);
    setDisabled(!pass);
  }, [accommodation]);

  useEffect(() => {
    if (data && !isError) {
      if (!data.resource) {
        setActiveTab((prevState) => (prevState - 1) as Steps);
      }
      handleChange("accommodation", {
        ...data.resource,
        hasPet: pets.length > 0,
      });
      setLoading(false);
    }
  }, [data]);

  return (
    <div>
      <h4 className="font-bold text-2xl text-primary-800 text-center hidden md:block">
        ¿Dónde vas a cuidar a las mascotas?
      </h4>
      <Col>
        <Container
          isLoading={isLoading}
          skeletonQty={2}
          variant="primary"
          title={"Detalles sobre tu alojamiento"}
          subtitle="Bríndanos información para poder saber un poco más sobre ti y tu alojamiento."
        >
          <div className="flex flex-col md:grid gap-4 md:grid-cols-2 md:gap-8 h-full">
            <div className="col-span-full h-full">
              <KeeperPhotos state={"accommodation"} />
              <p className="text-xs text-red-500 mt-1">
                {errors.accommodationPhotos}
              </p>
            </div>
            <div className="h-full">
              <p className="font-regular md:col-span-2">Tipo de alojamiento</p>
              <Dropdown
                rounded="md"
                value={accommodation?.locationType}
                options={[
                  {
                    label: "Casa",
                    value: "casa",
                  },
                  {
                    label: "Departamento",
                    value: "departamento",
                  },
                  {
                    label: "Casa con patio",
                    value: "casa-con-patio",
                  },
                  {
                    label: "Departamento con balcón",
                    value: "departamento-con-balcon",
                  },
                ]}
                onChange={(value) =>
                  handleChange("accommodation", {
                    locationType: value as LocationType,
                  })
                }
                error={errors.locationType}
              />
            </div>
            <div className="h-full">
              <p className="font-regular md:col-span-2">
                ¿Hay niños en el alojamiento?
              </p>
              <Switch
                onChange={(value) => {
                  handleChange("accommodation", { hasKids: !!value });
                }}
                activeValue={accommodation?.hasKids}
                options={[
                  {
                    label: "Si",
                    value: true,
                  },
                  {
                    label: "No",
                    value: false,
                  },
                ]}
                error={errors.hasKids}
              />
            </div>
            <div className="h-full">
              <TextArea
                label=" Danos una descripción de tu vivienda."
                placeholder="Ej: Estoy ubicado cerca del parque, lo cual es ideal para que tus mascotas jueguen, pasen tiempo al aire libre y hagan amigos."
                rows={5}
                value={accommodation?.locationDescription}
                onChange={(e) =>
                  handleChange("accommodation", {
                    locationDescription: e.target.value,
                  })
                }
                error={!!errors.locationDescription}
                errorMessage={errors.locationDescription}
              />
            </div>
          </div>
        </Container>

        <Container
          isLoading={isLoading || loading}
          variant="primary"
          title={"Sobre tus mascotas"}
          subtitle="Es importante para los clientes saber qué mascotas viven en tu hogar. Ten en cuenta que esta información se verá reflejada en tu perfil de cuidador."
        >
          <Col>
            <div>
              <p className="font-regular md:col-span-2">
                ¿Tienes mascotas en tu alojamiento?
              </p>
              <Switch
                onChange={(value) => {
                  handleChange("accommodation", { hasPet: !!value });
                }}
                activeValue={!!accommodation?.hasPet}
                options={[
                  {
                    label: "Si",
                    value: true,
                  },
                  {
                    label: "No",
                    value: false,
                  },
                ]}
                error={errors.hasPet}
              />
            </div>
            {accommodation?.hasPet && (
              <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {pets.map((pet) => (
                  <Card
                    size="sm"
                    key={pet.id}
                    route={`/mis-mascotas/perfil/${pet.id}?route=/cuidador/perfil?tab=3`}
                    image={pet.image}
                    title={pet.name}
                  />
                ))}
                <Card
                  size="sm"
                  route={"/mis-mascotas/agregar?route=/cuidador/perfil?tab=3"}
                  image={"plus"}
                  title={"Agregar mascota"}
                />
              </div>
            )}
          </Col>
        </Container>
      </Col>
    </div>
  );
}
