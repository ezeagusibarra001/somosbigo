"use client";
import { PET_SIZE, PET_TYPE, SERVICES } from "@/constants/Services";
import { useApp } from "@/context/AppContext";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import KeepersMap from "../components/KeepersMap";
import { PetType } from "@/types/services.types";
import Metadata from "@/app/components/Metadata";
import { useValidatePage } from "@/hooks/keepers/useValidatePage";
import Modal from "@/app/components/Modal";
import Col from "@/app/components/Col";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import axios from "axios";

export default function SearchService() {
  const router = useRouter();
  const {
    form,
    refreshCuidadores,
    loadingKeepers,
    cuidadores,
    currentPage,
    setCurrentPage,
    setCuidadores,
    locale,
  } = useApp();
  const { isReady } = useValidatePage("map", form);
  const [email, setEmail] = React.useState("");
  const params = useParams();
  const serviceKey = params?.sid as keyof typeof SERVICES;
  const searchParams = useSearchParams();
  const petType = searchParams?.get("type") as PetType;
  const petTypeMap = {
    Gato: [PET_TYPE["cat"]],
    Perro: [PET_TYPE["dog"]],
    Ambos: [PET_TYPE["dog"], PET_TYPE["cat"]],
  };
  const searchParam = {
    service: SERVICES[serviceKey],
    coordinates: {
      lat: form.address?.location.lat,
      lng: form.address?.location.lng,
    },
    petTypes: petTypeMap[petType],
    maxPetSize: petType === "Gato" ? PET_SIZE["Pequeño"] : form.maxPetSize,
    daysOff: form.selectedDays.map((date) => {
      const [day, month, year] = date.split("/").map(Number);
      return new Date(year, month - 1, day);
    }),
  };
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        toast.error("Por favor, ingresa un correo electrónico válido");
        return;
      }
      toast.loading("Enviando...");
      await axios.post("/api/save-sheet?sheet=white-list", {
        email,
        address: form.address?.address,
        lat: form.address?.location.lat,
        lng: form.address?.location.lng,
        selectedDays: form.selectedDays.join(", "),
        petType,
        petSize: petType === "Gato" ? PET_SIZE["Pequeño"] : form.maxPetSize,
        checkIn: form.checkin,
        checkOut: form.checkout,
        serviceKey,
        country: locale,
      });
      toast.dismiss();
      toast.success(
        "¡Gracias! Hemos recibido tu email y te avisaremos cuando lleguemos"
      );
      setIsSubmitted(true);
    } catch (error) {
      toast.dismiss();
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isReady) {
      refreshCuidadores(searchParam);
    }
  }, [currentPage]);

  useEffect(() => {
    return () => {
      setCurrentPage(1);
      setCuidadores([]);
    };
  }, []);

  return (
    <>
      <Metadata
        title={`Encuentra ${serviceKey.replaceAll("-", " ")} para tu Mascota en Argentina | SomosBigo`}
        description={`Encuentra ${serviceKey.replaceAll("-", " ")} para tu mascota en Argentina con SomosBigo. Conecta con cuidadores confiables y reserva en línea fácilmente.`}
      />
      <KeepersMap keepers={cuidadores} form={form} />
      <Modal
        open={cuidadores?.length === 0 && !loadingKeepers}
        setOpen={() => {}}
        noButton
      >
        <Col gap="sm">
          {!isSubmitted ? (
            <>
              <h3 className="text-primary-800 font-bold text-center text-xl">
                Lo sentimos, no hay cuidadores cerca
              </h3>
              <p className="text-grey-500 font-regular text-center">
                Déjanos tu email y te avisaremos cuando lleguemos. ¡Además,
                recibirás un{" "}
                <strong className="font-bold">código de descuento</strong> para
                tu primera reserva!
              </p>
              <Input
                label="Tu correo electrónico"
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                value={email}
                placeholder="EJ: hola@somosbigo.com"
              />
              <Button
                onClick={handleSubmit}
                text={"Recibir código de descuento"}
                disabled={!email || loading}
                isLoading={loading}
                sufixIcon={<PaperAirplaneIcon className="w-4 h-4" />}
              />
            </>
          ) : (
            <>
              <h3 className="text-primary-800 font-bold text-center text-xl">
                ¡Gracias por tu interés!
              </h3>
              <p className="text-grey-500 font-regular text-center">
                Hemos recibido tu email. Te avisaremos cuando lleguemos a tu
                zona. Mientras tanto, visita nuestra página de inicio para más
                información.
              </p>
              <Button
                onClick={() => router.push("/")}
                text={"Volver a inicio"}
              />
            </>
          )}
        </Col>
      </Modal>
    </>
  );
}
