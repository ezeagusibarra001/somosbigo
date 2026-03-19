"use client";
import Col from "@/app/components/Col";
import TextArea from "@/app/components/TextArea";
import { Slider } from "@/app/components/ui/Slider";
import { AuthContext } from "@/context/AuthContext";
import { useSearchForm } from "@/context/SearchFormContext";
import { formatCurrency } from "@/utils/app/money";
import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import { Pet } from "@/types/pets.types";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import Skeleton from "@/app/components/Skeleton";
import Card from "@/app/mis-mascotas/components/Card";
import Item from "@/app/components/Item";
import { petsBudgetAndMessageSchema } from "@/app/components/home/searchFormStepper/searchKeepers/validationSchema";
import ErrorLabel from "@/app/components/ErrorLabel";

export default function PetsBudgetAndMessage({
  route = "/",
}: {
  route?: string;
}) {
  const { userData } = useContext(AuthContext);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const { searchKeeperState, setSearchKeeperState } = useSearchForm();

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const router = useRouter();

  const validateAndSetState = (updatedState: typeof searchKeeperState) => {
    const result = petsBudgetAndMessageSchema.safeParse(updatedState);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
    } else {
      setErrors({});
    }
    setSearchKeeperState(updatedState);
  };

  const getPets = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/pets");
      setPets(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    validateAndSetState(searchKeeperState);
  }, []);

  useEffect(() => {
    if (userData) getPets();
  }, [userData]);

  if (!userData) {
    return (
      <Col>
        <p className="text-grey-500 font-medium text-xl mt-2 text-center">
          Necesitas estar logueado para seleccionar la cantidad de mascotas
        </p>
        <Button text="Ingresar" onClick={() => router.push("/auth")} />
      </Col>
    );
  }

  return (
    <Col>
      {/* <h4 className="text-grey-800">Selecciona tus mascotas</h4> */}
      <h5 className="text-grey-800 mb-2">¿Qué mascotas necesitan cuidado?</h5>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {loading ? (
          <div className="col-span-full">
            <Skeleton count={2} />
          </div>
        ) : (
          <>
            {pets.map((p) => (
              <button
                key={p.id}
                onClick={(e) => {
                  e.stopPropagation();
                  const updatedPets = searchKeeperState.pets.includes(p)
                    ? searchKeeperState.pets.filter((pet) => pet.id !== p.id)
                    : [...searchKeeperState.pets, p];

                  validateAndSetState({
                    ...searchKeeperState,
                    pets: updatedPets.filter(
                      (pet, index, self) =>
                        index === self.findIndex((t) => t.id === pet.id)
                    ),
                  });
                }}
              >
                <Card
                  active={searchKeeperState.pets.some(
                    (selectedPet) => selectedPet.id === p.id
                  )}
                  size="xss"
                  image={p.image}
                  title={p.name}
                />
              </button>
            ))}
            <Card
              size="xss"
              route={`/mis-mascotas/agregar?route=${route}`}
              image={"plus"}
              title={"Agregar mascota"}
            />
          </>
        )}
      </div>
      <ErrorLabel
        errorMessage={errors.pets?.[0] || ""}
        showErrorMessage={!!errors.pets?.length}
      />

      <Item label="Escribe un mensaje para los cuidadores" optional>
        <TextArea
          placeholder="Ej: Mi mascota es muy activa y necesita salir a pasear 3 veces al día"
          onChange={(e) =>
            validateAndSetState({
              ...searchKeeperState,
              message: e.target.value,
            })
          }
          value={searchKeeperState.message}
        />
        <ErrorLabel
          errorMessage={errors.message?.[0] || ""}
          showErrorMessage={!!errors.message?.length}
        />
      </Item>

      <Col gap="xs">
        <h5 className="text-grey-800">
          ¿Cuál es tu presupuesto por día y por mascota?
        </h5>
        <Slider
          min={5000}
          max={50000}
          step={100}
          value={searchKeeperState.budget}
          onValueChange={(budget) => {
            validateAndSetState({ ...searchKeeperState, budget });
          }}
          className="mt-4"
        />
        <p className="text-grey-600 font-bold text-xl mt-2">
          {formatCurrency(searchKeeperState.budget[0])}
        </p>
        <ErrorLabel
          errorMessage={errors.budget?.[0] || ""}
          showErrorMessage={!!errors.budget?.length}
        />
      </Col>
    </Col>
  );
}
