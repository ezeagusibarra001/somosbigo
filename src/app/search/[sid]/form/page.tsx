"use client";
import Back from "@/app/components/Back";
import Metadata from "@/app/components/Metadata";
import { SERVICES, SERVICES_ID } from "@/constants/Services";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import React, { useContext, useEffect, useMemo } from "react";
import CardWrapper from "../../keeper/components/CardWrapper";
import Col from "@/app/components/Col";
import Container from "@/app/cuidador/perfil/components/Container";
import { useSearch } from "../../context/SearchContext";
import ServiceSelector from "../../keeper/components/schedules/ServiceSelector";
import Button from "@/app/components/Button";
import { usePets } from "@/app/mis-mascotas/context/PetContext";
import Card from "@/app/mis-mascotas/components/Card";
import { formatCurrency } from "@/utils/app/money";
import Skeleton from "@/app/components/Skeleton";
import { getActivity } from "@/utils/app/keepers/host";
import Input from "@/app/components/Input";
import { useApp } from "@/context/AppContext";
import { AuthContext } from "@/context/AuthContext";
import PhoneInput from "@/app/components/PhoneInput";
import DatesNTime from "./components/DatesNTime";

export default function Form() {
  const { userData } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const kid = searchParams.get("kid");
  const sid = searchParams.get("sid") as keyof typeof SERVICES_ID;
  const serviceKey = SERVICES_ID[sid] as keyof typeof SERVICES;
  const { form, setForm } = useApp();
  const {
    setTargetService,
    targetService,
    searchKeeper,
    initializeStates,
    selectedPets,
    toggleSelectedPet,
    realPrice,
    qtyOfServices,
    timeForm,
    schedules,
  } = useSearch();

  useEffect(() => {
    if (!sid || !form.address) {
      router.push("/");
    }
    setForm({
      ...form,
      name: userData?.displayName || "",
      phone: userData?.phone || "",
    });
    if (sid && kid && !targetService && !searchKeeper) {
      initializeStates(sid, kid);
    }
  }, []);

  const { pets, loading } = usePets();

  const disabled = useMemo(() => {
    if (selectedPets.length === 0) return true;
    if (!form.name || form.name.length === 0) return true;
    if (!form.phone || form.phone.length === 0) return true;
    if (
      targetService?.petServiceId === SERVICES["visitas-en-casa"] ||
      targetService?.petServiceId === SERVICES["paseos"]
    ) {
      // const isCompleted = schedules.every((schedule) =>
      //   schedule.time.map((time) => time !== "").every((time) => time)
      // );
      // return !isCompleted;
      return false;
    } else {
      const hasCheckInAndCheckOut =
        timeForm &&
        !!timeForm?.timeIn &&
        timeForm?.timeIn !== "" &&
        !!timeForm?.timeOut &&
        timeForm?.timeOut !== "";
      return !hasCheckInAndCheckOut;
    }
  }, [selectedPets, schedules, timeForm, targetService]);

  return (
    <>
      <Metadata
        title={`Completa los Datos para el servicio de tu Mascotas | SomosBigo`}
        description={`Ingresa la información de contacto y detalles de tu mascota para finalizar la reserva en SomosBigo. ¡Garantiza la mejor experiencia para tu mascota!`}
      />
      <div className="bg-background min-h-[calc(100vh-5.5rem)] p-4">
        <Col gap="sm">
          <CardWrapper>
            <Back
              text="Formulario de contratación"
              handleBack={() => {
                router.push(`/search/keeper/${kid}?petServiceId=${sid}`);
              }}
            />
          </CardWrapper>
          <Container
            title={"Finaliza tu contratación"}
            subtitle="Completa el siguiente formulario para finalizar la contratación de tu servicio."
          >
            <Col gap="sm">
              <ServiceSelector
                targetService={targetService}
                services={searchKeeper?.services || []}
                onServiceChange={setTargetService}
              />
              <Input
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Juan Pérez"
                label="Tu nombre completo"
                value={form.name}
                error={!form.name || form.name.length === 0}
                errorMessage="Ingresa tu nombre completo"
              />
              <PhoneInput
                onChange={(phone) => setForm({ ...form, phone: phone })}
                label="Teléfono de contacto"
                value={form.phone}
                error={
                  !form.phone || form.phone.length <= 3
                    ? "Ingresa un número de teléfono válido"
                    : ""
                }
              />
              <DatesNTime kid={kid} />
              <div>
                <h3 className="font-regular text-black pb-2">
                  Selecciona tus mascotas
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 ">
                  {loading ? (
                    <div className="col-span-full">
                      <Skeleton count={2} />
                    </div>
                  ) : (
                    <>
                      {pets.map((p, i) => (
                        <button
                          key={p.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSelectedPet(p);
                          }}
                        >
                          <Card
                            active={selectedPets.some(
                              (selectedPet) => selectedPet.id === p.id
                            )}
                            size="sm"
                            image={p.image}
                            title={p.name}
                          />
                        </button>
                      ))}
                      <Card
                        size="sm"
                        route={`/mis-mascotas/agregar?route=${pathname}?kid=${kid}&sid=${targetService?.petServiceId}`}
                        image={"plus"}
                        title={"Agregar mascota"}
                      />
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-4 w-full items-center pt-4">
                <div className="max-w-44 min-w-fit flex flex-col">
                  <h5 className="text-grey-500 font-bold">
                    {formatCurrency(realPrice)}
                  </h5>
                  <span className="font-light text-black">
                    {qtyOfServices} {getActivity(serviceKey)}
                  </span>
                </div>
                <Button
                  disabled={disabled}
                  onClick={() =>
                    router.push(
                      `/search/${serviceKey}/checkout?kid=${kid}&sid=${sid}`
                    )
                  }
                  text="Contactar al cuidador"
                />
              </div>
            </Col>
          </Container>
        </Col>
      </div>
    </>
  );
}
