"use client";
import React, { useState } from "react";
import { KeeperProvider, Steps, useKeeper } from "./context/KeeperContext";
import { Stepper } from "../components/Stepper";
import Back from "@/app/components/Back";
import { useRouter } from "next/navigation";
import { PetProvider } from "@/app/mis-mascotas/context/PetContext";
import Next from "@/app/components/Next";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Steps>(0);
  const handleBackStep = () => {
    if (activeTab === 0) {
      router.back();
    } else {
      setActiveTab(Math.max(activeTab - 1, 0) as Steps);
    }
    scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <KeeperProvider activeTab={activeTab} setActiveTab={setActiveTab}>
      <PetProvider>
        <div className="bg-background min-h-screen p-4 md:p-8">
          <div className="flex justify-between">
            <Back handleBack={handleBackStep} />
            <Next />
          </div>
          <Stepper
            steps={[
              {
                title: "Sobre ti",
                subtitle: "Próximo paso: Servicios y tarifas",
                step: 0,
              },
              {
                title: "Servicios y tarifas",
                subtitle: "Próximo paso: Horarios",
                step: 1,
              },
              {
                title: "Horarios",
                subtitle: "Próximo paso: Tu alojamiento",
                step: 2,
              },
              {
                title: "Sobre tu alojamiento",
                subtitle: "Próximo paso: Detalles y pagos",
                step: 3,
              },
              {
                title: "Detalles y pagos",
                subtitle: "Próximo paso: Vista previa",
                step: 4,
              },
              {
                title: "Vista previa",
                subtitle: "¡Ya casi terminas!",
                step: 5,
              },
            ]}
            currentStep={activeTab}
          />
          {children}
        </div>
      </PetProvider>
    </KeeperProvider>
  );
}
