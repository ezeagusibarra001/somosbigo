import ProfileImageUpload from "@/app/components/ProfileImageUpload";
import { PetInProgress, PetSex } from "@/types/pets.types";
import React, { Dispatch, SetStateAction } from "react";
import Item from "./Item";
import Input from "@/app/components/Input";
import DateInput from "@/app/components/DateInput";
import Switch from "@/app/components/Switch";
import Dropdown from "@/app/components/Dropdown";
import SearchableDropDown from "@/app/components/SearchableDropDown";
import { razasDePerros } from "@/constants/Pets";
import { useScrollTo } from "@/hooks/useScrollTo";
import PhoneInput from "@/app/components/PhoneInput";
import {
  getPartidos,
  getProvincias,
} from "@/utils/app/estados-ciudades/location";
import { useApp } from "@/context/AppContext";
interface FormStep1 {
  pet?: PetInProgress;
  handleChange: (changes: Partial<PetInProgress>) => void;
  qrId: string;
  setQrId: Dispatch<SetStateAction<string>>;
  errors: Partial<Record<keyof PetInProgress, string>>;
  isEdit?: boolean;
  title: string;
  subtitle: string;
  imgButton: string;
}

export default function FormStep1({
  pet,
  handleChange,
  qrId,
  setQrId,
  errors,
  title,
  subtitle,
  imgButton,
}: FormStep1) {
  useScrollTo("top");
  const { locale } = useApp();
  return (
    <div className="grid md:grid-cols-4 gap-8">
      <div className="text-balance">
        <h2 className="font-bold sm:text-2xl text-3xl text-primary-800">
          {title}
        </h2>
        <p className="font-regular sm:text-base text-lg text-grey-500">
          {subtitle}
        </p>
      </div>
      <div className="col-span-3 flex flex-col gap-8">
        <Item label="Foto de la mascota">
          <ProfileImageUpload
            value={pet?.image}
            onChange={(image) => handleChange({ image })}
            buttonText={imgButton}
            noText
            error={errors.image}
          />
        </Item>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Nombre">
            <Input
              borderRadius="rounded-md"
              placeholder="Ingrese el nombre de la mascota"
              value={pet?.name}
              onChange={(e) => handleChange({ name: e.target.value })}
              error={!!errors.name}
              errorMessage={errors.name}
            />
          </Item>
          <Item label="Teléfono de contacto">
            <PhoneInput
              value={pet?.phone?.toString()}
              onChange={(phone) => {
                handleChange({ phone });
              }}
              error={errors.phone}
            />
          </Item>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Fecha de nacimiento (aproximada)">
            <DateInput
              borderRadius="rounded-md"
              value={pet?.birthday as string}
              onChange={(value) => {
                handleChange({ birthday: value });
              }}
              placeholder="dd/mm/aaaa"
              isBirthDate
              error={!!errors.birthday}
              errorMessage={errors.birthday}
            />
          </Item>
          <Item label="Medalla QR" optional>
            <Input
              borderRadius="rounded-md"
              placeholder="Ingrese el código QR de la medalla"
              value={qrId}
              onChange={(e) => setQrId(e.target.value)}
            />
          </Item>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Sexo">
            <Switch
              onChange={(value) => {
                handleChange({ sex: value as PetSex });
              }}
              options={[
                {
                  label: "Macho",
                  value: "MALE",
                },
                {
                  label: "Hembra",
                  value: "FEMALE",
                },
              ]}
              activeValue={pet?.sex}
              error={errors.sex}
            />
          </Item>
          <Item label="Tipo de mascota">
            <Switch
              onChange={(value) => {
                handleChange({ petTypeId: value as string, breed: undefined });
              }}
              options={[
                {
                  label: "Perro",
                  value: "4c0abcd1-d549-4748-ab65-f8399b79c871",
                },
                {
                  label: "Gato",
                  value: "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf",
                },
              ]}
              activeValue={pet?.petTypeId}
              error={errors.petTypeId}
            />
          </Item>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Tamaño" className="row-start-2 md:row-start-1">
            <Dropdown
              rounded="md"
              options={[
                {
                  label: "Pequeño (1 a 10kg)",
                  value: "7ca22ec2-6265-49fc-905e-615a4eab124e",
                },
                {
                  label: "Mediano (11 a 25kg)",
                  value: "f9ae6e0a-d36d-4db5-9b89-4c3cd0f81879",
                },
                {
                  label: "Grande (26 a 44kg)",
                  value: "80dd3815-f908-43a8-b6a4-32f5cd6f25cc",
                },
                {
                  label: "Muy grande (45kg o mas)",
                  value: "e0c4abff-11c3-448e-a24a-1da075af927d",
                },
              ]}
              onChange={(value) => handleChange({ petSizeId: value as string })}
              value={pet?.petSizeId}
              error={errors.petSizeId}
            />
          </Item>
          {pet?.petTypeId === "4c0abcd1-d549-4748-ab65-f8399b79c871" && (
            <Item label="Raza de mascota">
              <SearchableDropDown
                rounded="md"
                placeholder="Ingrese la raza"
                options={razasDePerros.map((raza) => ({
                  label: raza,
                  value: raza,
                }))}
                onChange={(value) => handleChange({ breed: value })}
                value={pet.breed ? pet.breed : null}
                error={"Obligatorio"}
              />
            </Item>
          )}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Provincia">
            <SearchableDropDown
              rounded="md"
              placeholder="Ej. Buenos Aires"
              options={getProvincias(locale)}
              onChange={(value) =>
                handleChange({ province: value as string, locality: "" })
              }
              value={pet?.province || ""}
              error={errors.province}
            />
          </Item>
          <Item label="Ciudad">
            <SearchableDropDown
              rounded="md"
              placeholder="Ej. CABA"
              options={getPartidos(locale, pet?.province)}
              onChange={(value) => handleChange({ locality: value as string })}
              value={pet?.locality || ""}
              error={errors.locality}
            />
          </Item>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Item label="Tipo de alimento" optional>
            <Input
              borderRadius="rounded-md"
              placeholder="Ej: Royal Canin Mini Adulto 3kg/ BARF"
              value={pet?.food || ""}
              onChange={(e) => handleChange({ food: e.target.value })}
            />
          </Item>
        </div>
      </div>
    </div>
  );
}
