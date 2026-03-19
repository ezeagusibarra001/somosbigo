"use client";

import { motion } from "framer-motion";
import { useContext, useEffect } from "react";
import { Card, CardContent } from "@/app/components/ui/Card";
import Button from "@/app/components/Button";
import Input from "@/app/components/Input";
import PhoneInput from "@/app/components/PhoneInput";
import ServiceSelector from "@/app/components/home/searchFormStepper/searchKeepers/ServiceSelector";
import PeriodAndLocation from "@/app/components/home/searchFormStepper/searchKeepers/PeriodAndLocation";
import PetsBudgetAndMessage from "@/app/components/home/searchFormStepper/publishSimpleOrder/PetsBudgetAndMessage";
import { useSearchForm } from "@/context/SearchFormContext";
import { AuthContext } from "@/context/AuthContext";

export default function CreateServiceRequest() {
  const { userData } = useContext(AuthContext);
  const {
    canPublishSimpleOrder,
    handlePublishSimpleOrder,
    loading,
    searchKeeperState,
    setSearchKeeperState,
  } = useSearchForm();

  // Precargar datos del usuario
  useEffect(() => {
    if (userData && (!searchKeeperState.name || !searchKeeperState.phone)) {
      setSearchKeeperState({
        ...searchKeeperState,
        name:
          searchKeeperState.name ||
          `${userData.firstName || ""} ${userData.lastName || ""}`.trim(),
        phone: searchKeeperState.phone || userData.phone || "",
      });
    }
  }, [userData, searchKeeperState.name, searchKeeperState.phone]);

  return (
    <div className="min-h-screen bg-background md:py-8">
      <div className="max-w-3xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-primary-900 mb-8">
            <h1 className="text-2xl font-bold mb-2">Canal de servicios</h1>
            <p className="opacity-90">
              Publicá tu solicitud de servicio en SomosBigo y esperá a que te
              contacte tu cuidador ideal.
            </p>
          </div>

          <Card className="bg-white rounded-xl py-6">
            <CardContent className="space-y-6">
              {/* Service Type */}
              <div className="space-y-2">
                <label className="text-primary-900 block">
                  Estoy buscando servicio de:
                </label>
                <ServiceSelector />
              </div>
              <div className="space-y-2">
                <label className="text-primary-900 block">
                  ¿En donde y en qué periodo lo necesitas?
                </label>
                <PeriodAndLocation />
              </div>

              {/* User Information */}
              <Input
                onChange={(e) =>
                  setSearchKeeperState({
                    ...searchKeeperState,
                    name: e.target.value,
                  })
                }
                placeholder="Juan Pérez"
                label="Tu nombre completo"
                value={searchKeeperState.name}
                error={
                  !searchKeeperState.name || searchKeeperState.name.length === 0
                }
                errorMessage="Ingresa tu nombre completo"
              />
              <PhoneInput
                onChange={(phone) =>
                  setSearchKeeperState({ ...searchKeeperState, phone: phone })
                }
                label="Teléfono de contacto"
                value={searchKeeperState.phone}
                error={
                  !searchKeeperState.phone ||
                  searchKeeperState.phone.length <= 3
                    ? "Ingresa un número de teléfono válido"
                    : ""
                }
              />

              <PetsBudgetAndMessage route="/simple-orders/create" />

              {/* Submit Button */}
              <Button
                text="Publicar solicitud"
                onClick={handlePublishSimpleOrder}
                disabled={!canPublishSimpleOrder() || loading}
                isLoading={loading}
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
