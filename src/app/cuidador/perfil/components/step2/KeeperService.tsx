import Col from "@/app/components/Col";
import Dropdown from "@/app/components/Dropdown";
import Input from "@/app/components/Input";
import Item from "@/app/components/Item";
import Row from "@/app/components/Row";
import Switch from "@/app/components/Switch";
import SwitchMultiple from "@/app/components/SwitchMultiple";
import Tooltip from "@/app/components/Tooltip";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import React, { useContext, useMemo } from "react";
import { useKeeper } from "../../context/KeeperContext";
import { SERVICES } from "@/constants/Services";
import { formatCurrency } from "@/utils/app/money";
import {
  maxTarifasCuidadores,
  minTarifasCuidadores,
} from "@/constants/Cuidadores";
import { ServicesNames } from "@/types/global.types";
import ShowIf from "@/app/components/ShowIf";
import { ServicesOfKeepers } from "@/types/api.types";
import { PetServiceData } from "@/types/keeper.types";
import { getKeeperPlan, getKeeperCommissionRate } from "@/utils/app/orders";
import { AuthContext } from "@/context/AuthContext";

interface KeeperService {
  serviceType: ServicesNames;
}

export default function KeeperService({ serviceType }: KeeperService) {
  const { services, handleUpdateServiceTarifa } = useKeeper();
  const { userData } = useContext(AuthContext);
  const locale = "ar";

  const keeperPlan = useMemo(() => {
    return getKeeperPlan(userData?.keeper?.hasMercadoPagoLinked);
  }, [userData?.keeper?.hasMercadoPagoLinked]);

  const keeperCommissionRate = useMemo(() => {
    return getKeeperCommissionRate(keeperPlan);
  }, [keeperPlan]);

  const foundService = useMemo(() => {
    return services?.find(
      (service) => service.petServiceId === SERVICES[serviceType]
    );
  }, [services]);

  const labelMaps = {
    alojamiento: "¿Cuántas mascotas podes alojar al mismo tiempo?",
    "guarderia-de-dia": "¿Cuántas mascotas podes alojar al mismo tiempo?",
    "visitas-en-casa": "",
    paseos: "¿Qué cantidad de mascotas podes pasear?",
  };

  const priceLabelMap = {
    alojamiento: "Precio por mascota y por noche",
    "guarderia-de-dia": "Precio por mascota y por día",
    "visitas-en-casa": "Precio por hora de visita",
    paseos: "Precio por mascota y por hora de paseo",
  };

  const minPrice = minTarifasCuidadores(locale)[SERVICES[serviceType]];
  const maxPrice = maxTarifasCuidadores[SERVICES[serviceType]];

  return (
    <div className="py-8">
      <Col>
        <Row>
          <div>
            <Input
              label={priceLabelMap[serviceType]}
              type="number"
              value={parseInt(foundService?.price as unknown as string)}
              onChange={(event) =>
                handleUpdateServiceTarifa(
                  serviceType,
                  "price",
                  +event.target.value
                )
              }
              error={parseInt(foundService?.price as unknown as string) === 0}
              errorMessage="Ingrese el valor sin puntos ni símbolos “$”. Ej: 3000"
              placeholder="3000"
              sufixIcon={
                <Tooltip variant="sb-comission">
                  <button>
                    <InformationCircleIcon className="w-5 h-5 text-gray-400" />
                  </button>
                </Tooltip>
              }
            />
            <div className="flex justify-between items-center mt-2">
              <p className="font-regular text-black text-sm">
                Te quedas con:{" "}
                {formatCurrency(
                  foundService?.price
                    ? parseInt(foundService.price) * (1 - keeperCommissionRate)
                    : 0
                )}
              </p>
              {(!foundService?.price || foundService.price < minPrice) && (
                <p className="font-regular text-red-500 text-sm">
                  El precio no puede ser menor a {minPrice}
                </p>
              )}
              {!!foundService && foundService?.price > maxPrice && (
                <p className="font-regular text-red-500 text-sm">
                  El precio no puede ser mayor a {maxPrice}
                </p>
              )}
            </div>
          </div>
          <ShowIf show={serviceType !== "paseos"}>
            <Item label="¿Qué tipo de mascotas te gustaría cuidar?">
              <SwitchMultiple
                onChange={(values) => {
                  handleUpdateServiceTarifa(
                    serviceType,
                    "petTypes",
                    values.map((v) => ({
                      id: v,
                    }))
                  );
                }}
                activeValues={foundService?.petTypes?.map((p) => p.id)}
                options={[
                  {
                    label: "Perros",
                    value: "4c0abcd1-d549-4748-ab65-f8399b79c871",
                  },
                  {
                    label: "Gatos",
                    value: "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf",
                  },
                ]}
              />
              {foundService?.petTypes.length === 0 && (
                <p className="text-xs text-red-500 mt-1">Obligatorio</p>
              )}
            </Item>
          </ShowIf>
          <ShowIf show={serviceType === "paseos"}>
            <div>
              <PetSizes foundService={foundService} serviceType={serviceType} />
              {foundService?.maxPetSize === "" && (
                <p className="text-xs text-red-500 mt-1">Obligatorio</p>
              )}
            </div>
          </ShowIf>
        </Row>
        <Row>
          <ShowIf show={serviceType !== "visitas-en-casa"}>
            <Input
              label={labelMaps[serviceType]}
              type="number"
              value={foundService?.quantityPets || undefined}
              onChange={(event) =>
                handleUpdateServiceTarifa(
                  serviceType,
                  "quantityPets",
                  +event.target.value
                )
              }
              placeholder="3"
              error={
                (foundService?.quantityPets ?? 0) === 0 ||
                ((foundService?.quantityPets ?? 0) > 8 &&
                  foundService?.petServiceId === SERVICES["paseos"])
              }
              errorMessage={
                (foundService?.quantityPets ?? 0) === 0
                  ? "Obligatorio"
                  : "La cantidad máxima de mascotas permitida para paseos es 8"
              }
            />
          </ShowIf>
          <ShowIf
            show={serviceType === "visitas-en-casa" || serviceType === "paseos"}
          >
            <div>
              <Input
                label={
                  serviceType === "paseos"
                    ? "¿Cuál es tu rango de servicio?"
                    : "¿Qué distancia pode recorrer para realizar la visita?"
                }
                type="number"
                value={foundService?.distanceToTravel || undefined}
                onChange={(event) =>
                  handleUpdateServiceTarifa(
                    serviceType,
                    "distanceToTravel",
                    +event.target.value
                  )
                }
                placeholder="3"
                error={
                  !!foundService &&
                  (foundService?.distanceToTravel === 0 ||
                    ((foundService?.distanceToTravel ?? 0) > 100 &&
                      [
                        SERVICES["visitas-en-casa"],
                        SERVICES["paseos"],
                      ].includes(foundService?.petServiceId)))
                }
                errorMessage={
                  foundService?.distanceToTravel === 0
                    ? "Obligatorio"
                    : `La distancia máxima permitida para ${serviceType === "paseos" ? "paseos" : "cuidado a domicilio"} son 100 km`
                }
              />
              <div className="flex justify-between items-center mt-2">
                <p className="font-regular text-black text-sm">
                  En km. Tu perfil aparecerá para los clientes ubicados dentro
                  del rango seleccionado.
                </p>
              </div>
            </div>
          </ShowIf>
          <ShowIf show={serviceType !== "paseos"}>
            <div>
              <PetSizes foundService={foundService} serviceType={serviceType} />
              {foundService?.maxPetSize === "" && (
                <p className="text-xs text-red-500 mt-1">Obligatorio</p>
              )}
            </div>
          </ShowIf>
        </Row>
      </Col>
    </div>
  );
}

const PetSizes = ({
  foundService,
  serviceType,
}: {
  foundService?: PetServiceData | Partial<PetServiceData>;
  serviceType: ServicesNames;
}) => {
  const { handleUpdateServiceTarifa } = useKeeper();
  return (
    <Item label="¿Hasta que tamaños de mascota estas dispuesto a cuidar?">
      <Dropdown
        rounded="md"
        value={foundService?.maxPetSize}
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
        onChange={(value) => {
          handleUpdateServiceTarifa(serviceType, "maxPetSize", value);
        }}
      />
    </Item>
  );
};
