"use client";
import React, { useContext, useEffect } from "react";
import Button from "@/app/components/Button";
import { Steps, useKeeper } from "@/app/cuidador/perfil/context/KeeperContext";
import SobreTi from "@/app/cuidador/perfil/components/SobreTi";
import Metadata from "@/app/components/Metadata";
import ServicesNPrices from "@/app/cuidador/perfil/components/ServicesNPrices";
import PaymentsDetails from "@/app/cuidador/perfil/components/PaymentsDetails";
import SmartSchedules from "./components/SmartSchedules";
import LastStep from "@/app/cuidador/perfil/components/LastStep";
import Accommodation from "@/app/cuidador/perfil/components/Accommodation";
import { AuthContext } from "@/context/AuthContext";
import Loading from "@/app/components/Loading";
import { useSearchParams } from "next/navigation";
import { classNames } from "@/utils/app/className";

export default function UsuarioCuidador() {
  const params = useSearchParams();
  const tab = params?.get("tab");
  const { userData } = useContext(AuthContext);
  const {
    setActiveTab,
    handleNextStep,
    activeTab,
    disabled,
    refreshStates,
    loading,
    saveDisabled,
  } = useKeeper();

  const STEPS = {
    0: <SobreTi />,
    1: <ServicesNPrices />,
    2: <SmartSchedules />,
    3: <Accommodation />,
    4: <PaymentsDetails />,
    5: <LastStep />,
  };

  const BUTTON_VARIANTS = {
    container: (
      <div className={"grid md:grid-cols-5 gap-4 px-4 pb-4 md:pb-0"}>
        <div className="md:col-start-2 md:col-span-4">
          <Button
            text={"Continuar"}
            disabled={activeTab === 5 || disabled || loading}
            onClick={() => handleNextStep()}
          />
        </div>
      </div>
    ),
    center: (
      <div className={"w-full md:w-1/2 mx-auto px-4 pb-4 md:pb-0"}>
        <Button
          text={"Continuar"}
          disabled={activeTab === 5 || disabled || loading}
          onClick={() => handleNextStep()}
        />
      </div>
    ),
    right: (
      <div className="w-full md:w-1/2 lg:w-1/3 ml-auto flex-col flex gap-2">
        {disabled && (
          <p className="px-4 font-bold text-red-500">
            Hay servicios sin horarios asignados.
          </p>
        )}
        <div className={"w-full flex gap-4 ml-auto px-4 pb-4 md:pb-0"}>
          <Button
            variant="secondary"
            text={"Guardar cambios"}
            disabled={activeTab === 5 || loading || saveDisabled}
            onClick={() => handleNextStep(true)}
          />
          <Button
            text={"Continuar"}
            disabled={activeTab === 5 || disabled || loading}
            onClick={() => handleNextStep()}
          />
        </div>
      </div>
    ),
    confirm: (
      <div className={"grid md:grid-cols-5 gap-4 px-4 pb-4 md:pb-0"}>
        <div className="md:col-start-2 md:col-span-4">
          <Button
            text={"Confirmar datos"}
            disabled={activeTab === 5 || disabled || loading}
            onClick={() => handleNextStep()}
          />
        </div>
      </div>
    ),
  };

  const BUTTON_STEPS_CLASS = {
    0: BUTTON_VARIANTS["container"],
    1: BUTTON_VARIANTS["center"],
    2: BUTTON_VARIANTS["right"],
    3: BUTTON_VARIANTS["container"],
    4: BUTTON_VARIANTS["confirm"],
    5: "",
  };

  const WIDTH_STEPS_CLASS = {
    0: "w-full md:w-11/12 mx-auto",
    1: "w-full md:w-9/12 mx-auto",
    2: "w-full md:w-11/12 mx-auto",
    3: "w-full md:w-11/12 mx-auto",
    4: "w-full md:w-11/12 mx-auto",
    5: "w-full lg:w-9/12 mx-auto",
  };

  useEffect(() => {
    return () => {
      refreshStates();
    };
  }, []);

  useEffect(() => {
    if (!!tab) setActiveTab(parseInt(tab) as Steps);
  }, [tab]);

  return (
    <div>
      <Metadata
        title={"Cuidadores de Mascotas: ¡Descubre Profesionales en SomosBigo!"}
        description={
          "Conoce a los cuidadores de mascotas disponibles en Argentina a través de SomosBigo. Encuentra servicios de alojamiento, paseos y mas para tu mascota."
        }
      />
      <Loading isLoading={!userData}>
        <div
          className={classNames(
            WIDTH_STEPS_CLASS[activeTab],
            "flex flex-col gap-4 my-4 rounded-2xl bg-white md:px-4 md:py-8"
          )}
        >
          {STEPS[activeTab]}
          {BUTTON_STEPS_CLASS[activeTab]}
        </div>
      </Loading>
    </div>
  );
}
