"use client";
import React from "react";
import { useKeeper } from "../../context/KeeperContext";
import ProfileImageUpload from "@/app/components/ProfileImageUpload";
import Item from "@/app/components/Item";
import Col from "@/app/components/Col";
import Row from "@/app/components/Row";
import Input from "@/app/components/Input";
import Dropdown from "@/app/components/Dropdown";
import DateInput from "@/app/components/DateInput";
import { convertToISO8601, isoToDdmmyyyy } from "@/utils/app/dates";
import { AboutYouSchema } from "../../schemas/aboutYouSchema";
import PhoneInput from "@/app/components/PhoneInput";
export default function PersonalData({
  errors,
}: {
  errors: Partial<Record<keyof AboutYouSchema, string>>;
}) {
  const { aboutYou, handleChange } = useKeeper();
  return (
    <div className="w-full">
      <Col>
        <Item label={"Foto de perfil"}>
          <ProfileImageUpload
            value={aboutYou?.image}
            onChange={(image) => handleChange("aboutYou", { image })}
            noText
            buttonText={aboutYou?.image ? "Editar imagen" : "Agregar imagen"}
            error={errors.image}
          />
        </Item>
        <Row>
          <Input
            label="Nombre(s)"
            value={aboutYou?.firstName}
            onChange={(event) =>
              handleChange("aboutYou", { firstName: event.target.value })
            }
            placeholder="Martin"
            error={!!errors.firstName}
            errorMessage={errors.firstName}
          />

          <Input
            label="Apellido"
            value={aboutYou?.lastName}
            onChange={(event) =>
              handleChange("aboutYou", { lastName: event.target.value })
            }
            placeholder="Perez"
            error={!!errors.lastName}
            errorMessage={errors.lastName}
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
                handleChange("aboutYou", { sex: value as "FEMALE" | "MALE" })
              }
              value={aboutYou?.sex}
              error={errors.sex}
            />
          </Item>
          <Item label="Teléfono celular">
            <PhoneInput
              value={aboutYou?.phoneNumber}
              onChange={(phone) => {
                handleChange("aboutYou", {
                  phoneNumber: phone,
                });
              }}
              error={errors.phoneNumber}
            />
          </Item>
        </Row>
        <Row>
          <Item label={"Fecha de nacimiento"}>
            <DateInput
              borderRadius="rounded-md"
              value={isoToDdmmyyyy(aboutYou?.birthday)}
              onChange={(value) => {
                handleChange("aboutYou", { birthday: convertToISO8601(value) });
              }}
              isBirthDate
              error={!!errors.birthday}
              errorMessage={errors.birthday}
            />
          </Item>

          <Input
            label="DNI"
            value={aboutYou?.dni}
            onChange={(event) =>
              handleChange("aboutYou", { dni: event.target.value })
            }
            placeholder="44222333"
            error={!!errors.dni}
            errorMessage={errors.dni}
          />
        </Row>
      </Col>
    </div>
  );
}
