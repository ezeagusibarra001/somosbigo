import React, { useState, useEffect, useContext, useMemo } from "react";
import { KeeperProfile } from "@/types/keeper.types";
import Modal from "@/app/components/Modal";
import { classNames } from "@/utils/app/className";
import { useIsMobile } from "@/hooks/useIsMobile";
import { MapPinIcon, StarIcon } from "@heroicons/react/24/outline";
import Button from "@/app/components/Button";
import Slider from "@/app/components/Slider";
import Skeleton from "@/app/components/Skeleton";
import { formatNumberWithDots } from "@/utils/app/numbers";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { SERVICES, SERVICES_ID } from "@/constants/Services";
import toast from "react-hot-toast";
import { AuthContext } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import Col from "@/app/components/Col";
import ServiceButton from "@/app/components/home/search/ServiceButton";
import { IconName } from "@/types/icon.types";
import { SERVICE_OPTIONS } from "@/app/components/home/Search";
import LocationNDays from "@/app/components/home/search/LocationNDays";

interface QuickView {
  keeper?: KeeperProfile;
  isLoading: boolean;
}

export default function QuickView({ keeper, isLoading }: QuickView) {
  const router = useRouter();
  const params = useParams();
  const kid = params?.kid as string;
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();
  const { userData } = useContext(AuthContext);
  const { form, setForm } = useApp();
  const [open, setOpen] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const images = keeper?.keeperPhotos?.map((kp) => kp.image) || [];
  const petServiceIdParam = searchParams.get("petServiceId") || "";
  const [petServiceId, setSelectedPetServiceId] = useState(petServiceIdParam);

  useEffect(() => {
    if (!!sessionStorage.getItem("form")) {
      const formState = JSON.parse(sessionStorage.getItem("form")!);
      setForm(formState);
    }
  }, []);

  const handleNext = () => {
    if (!userData?.id) {
      toast.error("Necesitas loguearte para avanzar.");
      sessionStorage.setItem("form", JSON.stringify(form));
      sessionStorage.setItem(
        "route",
        `/search/keeper/${kid}?petServiceId=${petServiceId}`
      );
      router.push(`/auth?hasRoute=true`);
      return;
    }
    router.push(
      `/search/${SERVICES_ID[petServiceId as keyof typeof SERVICES_ID]}/form?kid=${kid}&sid=${petServiceId}`
    );
  };

  const isFormComplete = useMemo(() => {
    const { address, selectedDays, checkin, checkout } = form;

    return (
      address !== null &&
      selectedDays.length > 0 &&
      checkin !== "" &&
      checkout !== "" &&
      petServiceId !== ""
    );
  }, [form, petServiceId]);

  if (isLoading) {
    return (
      <div className="bg-white mx-0 text-pretty font-base p-4 rounded-lg">
        <Skeleton noDots count={4} />
      </div>
    );
  }

  return (
    <>
      <div className="bg-white mx-0 text-pretty font-base p-4 rounded-lg">
        <div className="grid grid-flow-row gap-4 md:grid-cols-2 p-4 rounded-lg">
          <div className="grid grid-flow-row gap-2">
            <img
              src={keeper?.image}
              className="object-center max-h-24 md:max-h-32 aspect-square rounded-lg"
            />
            <p className="font-bold text-lg text-grey-500">
              {keeper?.firstName} {keeper?.lastName}
            </p>
            <div className="flex flex-row">
              <p className="flex font-regular md:whitespace-nowrap">
                <MapPinIcon className="max-h-5 max-w-4" />
                {keeper?.locality}, {keeper?.province}
              </p>
              {keeper?.distance && (
                <li className="list-disc font-light ml-2 md:ml-4">
                  (A{" "}
                  {formatNumberWithDots(
                    parseFloat(keeper?.distance.toFixed(1))
                  )}{" "}
                  km de distancia)
                </li>
              )}
            </div>
            <div className="flex flex-row items-center">
              <p className="font-light">
                {keeper?.averageStars && keeper.averageStars > 0
                  ? keeper?.averageStars?.toFixed(2)
                  : "Sin calificaciones"}
              </p>
              <StarIcon className="max-h-4 pl-1" />
              <li className="list-disc font-light ml-2 md:ml-4">
                {keeper?.countOfServicesProvided} servicios brindados
              </li>
            </div>
            <p className="font-light text-grey-500 whitespace-pre-line">
              {keeper?.aboutMe}
            </p>
            <Button
              data-testid="contact-keeper"
              onClick={() => {
                if (!isFormComplete) {
                  setOpenForm(true);
                  return;
                }
                handleNext();
              }}
              text={`Contactar ${keeper?.firstName && `a ${keeper?.firstName}`}`}
            />
          </div>
          <div className="md:grid md:grid-cols-2 md:grid-rows-2 gap-2">
            {images.slice(0, 3).map((i, index) => (
              <div
                key={index}
                className={classNames(
                  index > 0 && isMobile ? "hidden" : "",
                  "w-full min-h-32 max-h-40 md:max-h-48 md:aspect-square relative"
                )}
              >
                <img
                  src={i}
                  alt="img"
                  className="object-cover h-40 w-full md:h-full rounded-lg"
                />
                <button
                  onClick={() => setOpen(true)}
                  className={classNames(
                    isMobile ? "block" : "hidden",
                    "bg-black h-full w-full absolute inset-0 flex items-center justify-center rounded-lg bg-opacity-50 text-opacity-100"
                  )}
                >
                  <p className="absolute top-20 text-white underline">
                    Ver mas fotos
                  </p>
                </button>
              </div>
            ))}
            {images.length >= 4 && (
              <div className="relative w-full min-h-32 md:max-h-48 md:aspect-square hidden md:block">
                <img
                  src={images[3]}
                  alt="img"
                  className="object-cover w-full h-full rounded-lg"
                />
                {images.length > 4 && (
                  <button
                    onClick={() => setOpen(true)}
                    className="bg-black h-full w-full absolute inset-0 flex items-center justify-center rounded-lg bg-opacity-50 text-opacity-100"
                  >
                    <p className="absolute top-20 text-white underline">
                      Ver mas fotos
                    </p>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <Modal width="2xl" open={open} setOpen={setOpen}>
          <div>
            <Slider
              slides={images.map((i) => (
                <div key={i} className="w-full h-1/2">
                  <img
                    src={i}
                    alt="img"
                    className="object-cover h-96 w-full rounded-lg"
                  />
                </div>
              ))}
              hasImages={true}
            />
          </div>
        </Modal>
        <Modal width="2xl" open={openForm} setOpen={setOpenForm} noButton>
          <Col gap="sm">
            <Col gap="xs">
              <h4 className="font-bold text-primary-500 text-center text-xl text-balance">
                Necesitamos un poco de información para ayudarte a generar la
                contratación
              </h4>
              <p className="text-center text-sm text-grey-600 text-balance">
                Selecciona el tipo de servicio que necesitas para mostrarte
                opciones adecuadas y gestionar tu contratación eficientemente.
              </p>
            </Col>
            <h4 className="font-regular text-primary-500 mt-4">
              Estoy buscando servicio de:
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center mt-2">
              {SERVICE_OPTIONS.map((so) => (
                <ServiceButton
                  key={so.text}
                  icon={so.icon as IconName}
                  text={so.text}
                  callback={() => {
                    setSelectedPetServiceId(so.id);
                  }}
                  disabled={
                    !keeper?.services.find((s) => s.petServiceId === so.id)
                  }
                  active={petServiceId.includes(so.id)}
                />
              ))}
            </div>
            <h4 className="font-regular text-primary-500">
              Ubicación y fechas:
            </h4>
            <LocationNDays
              selectedService={`/${SERVICES_ID[petServiceId as keyof typeof SERVICES_ID]}`}
              withPortal={isMobile}
              direction="col"
            />
            <Button
              text={`Contactar ${keeper?.firstName && `a ${keeper?.firstName}`}`}
              onClick={handleNext}
              disabled={!isFormComplete}
            />
          </Col>
        </Modal>
      </div>
    </>
  );
}
