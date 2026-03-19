"use client";
import React from "react";
import ProfileImageUpload from "@/app/components/ProfileImageUpload";
import Item from "@/app/components/Item";
import Col from "@/app/components/Col";
import { AboutUserSchema } from "../schema/aboutUserSchema";
import { useUser } from "../../context/UserContext";
import Input from "@/app/components/Input";
import Row from "@/app/components/Row";
import Dropdown from "@/app/components/Dropdown";
import { convertToISO8601, isoToDdmmyyyy } from "@/utils/app/dates";
import DateInput from "@/app/components/DateInput";
import { EnvelopeIcon, PencilIcon } from "@heroicons/react/24/outline";
import Places from "@/app/components/Places";
import Map from "@/app/components/Map";
export default function AboutUser({
  errors,
  disabledEmail = true,
}: {
  disabledEmail?: boolean;
  errors: Partial<Record<keyof AboutUserSchema, string>> & {
    locations?: { address?: string; postalCode?: string }[];
  };
}) {
  const { aboutUser, handleChange } = useUser();
  const handleLocationChange = (index: number, updatedLocation: any) => {
    const updatedLocations = aboutUser?.locations.map((location, i) =>
      i === index ? { ...location, ...updatedLocation } : location
    );
    handleChange({ locations: updatedLocations });
  };

  return (
    <div className="w-full">
      <Col>
        <Item label={"Foto de perfil"}>
          <ProfileImageUpload
            value={aboutUser?.photoUrl}
            onChange={(photoUrl) => handleChange({ photoUrl })}
            noText
            buttonText={
              aboutUser?.photoUrl ? "Editar imagen" : "Agregar imagen"
            }
            error={errors.photoUrl}
          />
        </Item>
        <Row>
          <Input
            label="Nombre(s)"
            value={aboutUser?.firstName}
            onChange={(event) =>
              handleChange({ firstName: event.target.value })
            }
            placeholder="Martin"
            error={!!errors.firstName}
            errorMessage={errors.firstName}
          />

          <Input
            label="Apellido"
            value={aboutUser?.lastName}
            onChange={(event) => handleChange({ lastName: event.target.value })}
            placeholder="Perez"
            error={!!errors.lastName}
            errorMessage={errors.lastName}
          />
        </Row>
        <Row>
          <Input
            label="Correo electrónico"
            value={aboutUser?.email}
            onChange={(event) => handleChange({ email: event.target.value })}
            placeholder="martin@gmail.com"
            prefixIcon={<EnvelopeIcon className="w-5 h-5 text-grey-300" />}
            disabled={disabledEmail}
            error={!!errors.email}
            errorMessage={errors.email}
          />
          <Input
            label="DNI"
            value={aboutUser?.dni}
            onChange={(event) => handleChange({ dni: event.target.value })}
            placeholder="44222333"
            error={!!errors.dni}
            errorMessage={errors.dni}
          />
        </Row>
        <Row>
          <Item label={"Género"}>
            <Dropdown
              rounded="md"
              options={[
                {
                  label: "Mujer",
                  value: "FEMALE",
                },
                {
                  label: "Hombre",
                  value: "MALE",
                },
              ]}
              onChange={(value) =>
                handleChange({ sex: value as "FEMALE" | "MALE" })
              }
              value={aboutUser?.sex}
              error={errors.sex}
            />
          </Item>
          <Item label={"Fecha de nacimiento"}>
            <DateInput
              borderRadius="rounded-md"
              value={isoToDdmmyyyy(aboutUser?.birthday)}
              onChange={(value) => {
                handleChange({
                  birthday: convertToISO8601(value) as unknown as Date,
                });
              }}
              isBirthDate
              error={!!errors.birthday}
              errorMessage={errors.birthday}
            />
          </Item>
        </Row>
        {aboutUser?.locations.map((location, index) => (
          <Row key={index}>
            <Col>
              <div>
                <Places
                  label="Dirección"
                  noDescription
                  onChange={(address) => {
                    if (
                      address?.address !== "" &&
                      address?.address_components &&
                      address?.address_components.length > 0
                    ) {
                      handleLocationChange(index, {
                        address: address?.address,
                        lat: address?.location?.lat?.toString(),
                        lng: address?.location?.lng?.toString(),
                      });
                    }
                  }}
                  value={{
                    address: location?.address || "",
                    location: {
                      lat: +(location?.lat as string),
                      lng: +(location?.lng as string),
                    },
                    address_components: [],
                  }}
                />
                <p className="text-red-500 text-xs mt-1">
                  {errors.locations?.[index]?.address}
                </p>
              </div>
              <Input
                label="Código postal"
                placeholder="A1234"
                value={location?.postalCode}
                onChange={(e) =>
                  handleLocationChange(index, { postalCode: e.target.value })
                }
                error={!!errors.locations?.[index]?.postalCode}
                errorMessage={errors.locations?.[index]?.postalCode}
              />
            </Col>
            <Col>
              <Map
                useUserLocation={false}
                location={{
                  lat: +(location?.lat as string),
                  lng: +(location?.lng as string),
                }}
                markerLocationType="ball"
              />
            </Col>
          </Row>
        ))}
      </Col>
    </div>
  );
}
