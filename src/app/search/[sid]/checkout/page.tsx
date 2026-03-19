"use client";
import Back from "@/app/components/Back";
import Metadata from "@/app/components/Metadata";
import { SERVICES, SERVICES_ID } from "@/constants/Services";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import CardWrapper from "../../keeper/components/CardWrapper";
import Col from "@/app/components/Col";
import Container from "@/app/cuidador/perfil/components/Container";
import { useSearch } from "../../context/SearchContext";
import Button from "@/app/components/Button";
import { formatCurrency } from "@/utils/app/money";
import { getActivity } from "@/utils/app/keepers/host";
import ServiceSelector from "../../keeper/components/schedules/ServiceSelector";
import Dates from "./components/Dates";
import { useApp } from "@/context/AppContext";
import Host from "./components/Host";
import Location from "./components/Location";
import Receipt from "./components/Receipt";
import Discount from "./components/Discount";
import { servicesMap } from "@/constants/Cuidadores";
import { api } from "@/config/axios.config";
import toast from "react-hot-toast";
import { AuthContext } from "@/context/AuthContext";
import ConfirmationModal from "./components/ConfirmationModal";

export default function Checkout() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const kid = searchParams.get("kid");
  const sid = searchParams.get("sid") as keyof typeof SERVICES_ID;
  const serviceKey = SERVICES_ID[sid] as keyof typeof SERVICES;
  const [alsoPublish, setAlsoPublish] = useState(true);
  const { form } = useApp();
  const {
    realPrice,
    qtyOfServices,
    targetService,
    searchKeeper,
    setDiscount,
    paidPrice,
    selectedPets,
    coupon,
    timeForm,
    price,
    loadStateFromSessionStorage,
    saveStateToSessionStorage,
    serviceCharge,
  } = useSearch();
  const { userData } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStateFromSessionStorage();
  }, []);

  const handleCoordinar = async (message: string) => {
    try {
      setLoading(true);
      if (!userData?.id) {
        toast.error("Necesitas loguearte para avanzar.");
        saveStateToSessionStorage();
        sessionStorage.setItem("route", `/search/${serviceKey}/checkout`);
        router.push(`/auth?hasRoute=true`);
        return;
      }

      const payload: any = {
        keeperId: kid,
        address: form.address?.address,
        lat: form.address?.location.lat,
        lng: form.address?.location.lng,
        name: form.name,
        phone: form.phone,
        status: "interview",
        paidPrice: paidPrice + serviceCharge,
        realPrice: realPrice,
        petServiceId: SERVICES[serviceKey],
        selectedDays: form.selectedDays.map((d) => {
          const [dia, mes, año] = d.split("/");
          return `${año}-${mes}-${dia}`;
        }),
        pets: selectedPets.map((p) => p.id),
        discountId: coupon?.id,
        serviceExecutions: 1,
      };

      if (
        targetService?.petServiceId === SERVICES["visitas-en-casa"] ||
        targetService?.petServiceId === SERVICES["paseos"]
      ) {
        payload.serviceExecutions = parseInt(form.howMany);
      } else {
        payload.checkin = `${timeForm?.timeIn}:00`;
        payload.checkout = `${timeForm?.timeOut}:00`;
      }

      if (alsoPublish) {
        payload.message = message;
        payload.budget = price;
      }

      const { data } = await api.post("/orders", payload);
      router.push(
        `/compra/entrevista?oid=${data.resource.id}&kidName=${searchKeeper?.firstName || ""}`
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!targetService || !searchKeeper) {
    router.push("/");
    return null;
  }

  return (
    <div>
      <Metadata
        title={`Resumen de ${serviceKey.replaceAll("-", " ")} para Mascotas en Argentina | SomosBigo`}
        description={`Obtén un resumen detallado de los servicios de ${serviceKey.replaceAll("-", " ")} para mascotas en Argentina ofrecidos por SomosBigo.`}
      />
      <div className="bg-background min-h-[calc(100vh-5.5rem)] p-4">
        <Col gap="sm">
          <CardWrapper>
            <Back text="Detalle" />
          </CardWrapper>
          <Container
            title={"Detalle de solicitud"}
            subtitle="Por favor, revisa cuidadosamente toda la información proporcionada."
          >
            <Col gap="sm">
              <ServiceSelector
                disabled
                label="Servicio a contratar:"
                targetService={targetService}
              />
              <Host
                image={searchKeeper?.image}
                name={`${searchKeeper?.firstName} ${searchKeeper?.lastName}`}
              />
              <Dates
                checkin={form.checkin}
                checkout={form.checkout}
                serviceInfo={`${qtyOfServices} ${getActivity(serviceKey)}`}
              />
              <Location
                locationType={searchKeeper?.locationType || "casa"}
                address={searchKeeper?.address || ""}
              />
              <Receipt
                petServiceId={
                  targetService?.petServiceId as keyof typeof servicesMap
                }
              />
              <Discount callback={(d) => setDiscount(d)} />
              <div className="flex gap-4 w-full items-center pt-4 border-t border-gray-200">
                <div className="max-w-44 min-w-fit flex flex-col">
                  <h5 id="price-checkout" className="text-grey-500 font-bold">
                    {formatCurrency(paidPrice + serviceCharge)}
                  </h5>
                  <span className="font-light text-black">
                    {qtyOfServices} {getActivity(serviceKey)}
                  </span>
                </div>
                <Button
                  onClick={() => setOpen(true)}
                  text="Enviar solicitud sin costo"
                />
              </div>
            </Col>
          </Container>
        </Col>
      </div>
      <ConfirmationModal
        open={open}
        setOpen={setOpen}
        alsoPublish={alsoPublish}
        setAlsoPublish={setAlsoPublish}
        handleCoordinar={handleCoordinar}
        loading={loading}
        info={{
          petServiceId: SERVICES[serviceKey],
        }}
      />
    </div>
  );
}
