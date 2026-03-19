import { Disclosure } from "@headlessui/react";
import { ChevronDownIcon, UserIcon } from "@heroicons/react/20/solid";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { UserData } from "@/types/global.types";
import Icon from "@/app/components/Icon";
import { ApiPet } from "@/types/api.types";

export default function PetDetailAccordion({
  pet,
  user,
}: {
  pet?: ApiPet;
  user?: UserData;
}) {
  const aboutMeDetails = [
    { label: "Raza", value: pet?.breed },
    { label: "Fecha de nacimiento", value: pet?.birthday },

    { label: "Tamaño", value: pet?.petSize?.id },
    { label: "Sexo", value: pet?.sex },
    { label: "Tipo de mascota", value: pet?.petType?.id },
    {
      label: "Se lleva bien con niños",
      // @ts-ignore: Unreachable code error
      value: pet?.childFriendly ? "Sí" : "No",
    },
    // @ts-ignore: Unreachable code error
    { label: "Se lleva bien con gatos", value: pet?.catFriendly ? "Sí" : "No" },
    {
      label: "Se lleva bien con perros",
      // @ts-ignore: Unreachable code error
      value: pet?.dogFriendly ? "Sí" : "No",
    },

    { label: "Castrado", value: pet?.isNeutered ? "Sí" : "No" },
  ];

  const infoDetails = [
    { label: "Medalla QR", value: pet?.qr?.qrId || "" },

    { label: "Mi alimento es", value: pet?.food },

    { label: "Mis medicamentos son", value: pet?.medication },

    { label: "Información adicional", value: pet?.additionalInfo },
  ];

  const contactDetails = [
    { label: "Mi dueño es", value: user?.displayName || "Desconocido" },
    { label: "Su teléfono es", value: pet?.phone || "Desconocido" },
    { label: "Su dirección es", value: "Zapiola 565, Bernal" },
    { label: "Su ciudad es", value: "Bernal, Buenos Aires" },
  ];

  return (
    <>
      <div className="p-4 rounded-lg w-full">
        <Disclosure as="div">
          {({ open }) => (
            <>
              <dt>
                <Disclosure.Button className="w-full flex justify-between items-start">
                  <span className="font-regular text-base text-primary-800 flex gap-2">
                    <Icon
                      name="petFootprint"
                      className="w-4 h-4 fill-primary-800"
                    />
                    Sobre mí
                  </span>
                  <span>
                    <ChevronDownIcon
                      className={`text-primary-800 h-5 w-5 transform ${
                        open ? "rotate-0" : "rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </Disclosure.Button>
              </dt>
              <Disclosure.Panel as="dd" className="p-2">
                {aboutMeDetails.map(
                  (detail) =>
                    detail?.value && (
                      <div key={detail?.label} className="p-2 text-sm">
                        <h2 className="font-light">{detail?.label}: </h2>
                        <p className="font-regular">
                          {detail?.value.toString()}
                        </p>
                      </div>
                    )
                )}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>

      <div className="p-4 rounded-lg w-full">
        <Disclosure as="div">
          {({ open }) => (
            <>
              <dt>
                <Disclosure.Button className="w-full flex justify-between items-start">
                  <span className="font-regular text-base text-primary-800 flex gap-1">
                    <UserIcon className="w-4 h-4" />
                    Contacto
                  </span>
                  <span>
                    <ChevronDownIcon
                      className={`text-primary-800 h-5 w-5 transform ${
                        open ? "rotate-0" : "rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </Disclosure.Button>
              </dt>
              <Disclosure.Panel as="dd" className="p-2">
                {contactDetails.map(
                  (detail) =>
                    detail?.value && (
                      <div key={detail?.label} className="p-2 text-sm">
                        <h2 className="font-light">{detail?.label}: </h2>
                        <p className="font-regular">{detail?.value}</p>
                      </div>
                    )
                )}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>

      <div className="p-4 rounded-lg w-full">
        <Disclosure as="div">
          {({ open }) => (
            <>
              <dt>
                <Disclosure.Button className="w-full flex justify-between items-start">
                  <span className="font-regular text-base text-primary-800 flex gap-1">
                    <InformationCircleIcon className="w-5 h-5" />
                    Información
                  </span>
                  <span>
                    <ChevronDownIcon
                      className={`text-primary-800 h-5 w-5 transform ${
                        open ? "rotate-0" : "rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </Disclosure.Button>
              </dt>
              <Disclosure.Panel as="dd" className="p-2">
                {infoDetails.map(
                  (detail) =>
                    detail?.value && (
                      <div key={detail?.label} className="p-2 text-sm">
                        <h2 className="font-light">{detail?.label}: </h2>
                        <p className="font-regular">{detail?.value}</p>
                      </div>
                    )
                )}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </>
  );
}
