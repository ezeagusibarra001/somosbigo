"use client";
import Item from "@/app/components/Item";
import ProfileImageUpload from "@/app/components/ProfileImageUpload";
import React, { useContext, useEffect } from "react";
import Container from "./Container";
import Input from "@/app/components/Input";
import Row from "@/app/components/Row";
import { useKeeperRegister } from "@/hooks/useKeeperRegister";
import { useKeeper } from "../context/KeeperContext";
import { useValidate } from "@/hooks/keepers/useValidate";
import { paymentDetailsSchema } from "../schemas/paymentDetails";
import { COUNTRIES_WITH_ALIAS, Locale } from "@/constants/Global";
import SearchableDropDown from "@/app/components/SearchableDropDown";
import { BANK_ACCOUNT_TYPES, BANK_NAME_LIST } from "@/constants/Monnet";
import { AuthContext } from "@/context/AuthContext";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircleIcon,
  XCircleIcon,
  ChevronRightIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import {
  KEEPER_COMMISSION_PERCENTAGE_STANDARD,
  KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE,
} from "@/utils/app/orders";

export default function PaymentsDetails() {
  const locale: Locale = "ar";
  const { userData } = useContext(AuthContext);
  const { handleChange, paymentDetails, setDisabled, setLoading } = useKeeper();
  const hasMercadoPagoLinked = userData?.keeper?.hasMercadoPagoLinked;
  const { data, isError, isLoading } = useKeeperRegister("payment-details");
  const { errors, handleValidation } = useValidate(
    paymentDetailsSchema(locale as Locale, paymentDetails),
    paymentDetails
  );
  useEffect(() => {
    if (!paymentDetails) return;
    const pass = handleValidation(paymentDetails);
    setDisabled(!pass);
  }, [paymentDetails]);

  useEffect(() => {
    if (data && !isError) {
      handleChange("paymentDetails", data.resource);
      setLoading(false);
    }
  }, [data]);

  const getBankName = (code: string | null | undefined) => {
    return BANK_NAME_LIST[locale as Locale]?.find((bank) => bank.code === code)
      ?.name;
  };

  const getBankAccountTypeName = (code: number | null | undefined) => {
    return BANK_ACCOUNT_TYPES?.find((type) => type.value === code)?.label;
  };

  return (
    <div>
      <h4 className="font-bold text-2xl text-primary-800 text-center hidden md:block">
        Necesitamos una última información
      </h4>
      <Container
        isLoading={isLoading}
        skeletonQty={3}
        variant="primary"
        title={"Detalles y datos de pago"}
        subtitle={`Necesitamos la siguiente información para poder pagarte por tus servicios. Una vez terminado el servicio, el pago se realizará dentro de las siguientes 48 horas. \n Es obligatorio que el DNI, CBU/CVU ${COUNTRIES_WITH_ALIAS.includes(locale) ? "y el Alias" : ""} de la cuenta bancaria otorgada pertenezcan al cuidador.`}
      >
        {/* Sección MercadoPago */}
        <div className="mb-6 p-3 sm:p-4 rounded-xl border-2 border-dashed border-primary-200 bg-primary-50/50">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:block">
              <Image
                src="/payments/mercado-pago.svg"
                alt="MercadoPago"
                width={40}
                height={40}
                className="flex-shrink-0 sm:w-12 sm:h-12"
              />
              {/* Badge en mobile junto al logo */}
              <div className="sm:hidden">
                {hasMercadoPagoLinked ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    <CheckCircleIcon className="w-3 h-3" />
                    Vinculado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                    <XCircleIcon className="w-3 h-3" />
                    Sin vincular
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1">
              <div className="hidden sm:flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900">MercadoPago</h3>
                {hasMercadoPagoLinked ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    <CheckCircleIcon className="w-3 h-3" />
                    Vinculado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                    <XCircleIcon className="w-3 h-3" />
                    Sin vincular
                  </span>
                )}
              </div>

              {hasMercadoPagoLinked ? (
                <p className="text-sm text-gray-600">
                  ¡Excelente! Estás recibiendo pagos directamente y pagando solo{" "}
                  <span className="font-semibold text-green-600">
                    {KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE}%
                  </span>{" "}
                  de comisión.
                </p>
              ) : (
                <>
                  <p className="text-sm text-gray-600 mb-2">
                    Vinculá tu cuenta y reducí tu comisión del{" "}
                    <span className="font-semibold text-gray-900">
                      {KEEPER_COMMISSION_PERCENTAGE_STANDARD}%
                    </span>{" "}
                    al{" "}
                    <span className="font-semibold text-green-600">
                      {KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE}%
                    </span>
                  </p>
                  <div className="hidden sm:flex items-center gap-2 text-xs text-primary-600">
                    <SparklesIcon className="w-4 h-4" />
                    <span>Recibí los pagos directamente en tu cuenta</span>
                  </div>
                </>
              )}
            </div>

            <Link
              href="/cuidador/configuracion"
              className="flex items-center justify-center gap-1 w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex-shrink-0"
            >
              {hasMercadoPagoLinked
                ? "Ver configuración"
                : "Vincular MercadoPago"}
              <ChevronRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <Row>
          <Item label={`Foto de frente del ${"DNI"}`}>
            <ProfileImageUpload
              value={paymentDetails?.frontDniImage}
              onChange={(image) =>
                handleChange("paymentDetails", { frontDniImage: image })
              }
              noText
              buttonText={"Agregar imagen"}
              error={errors.frontDniImage}
            />
          </Item>
          <Item label={`Foto del dorso del ${"DNI"}`}>
            <ProfileImageUpload
              value={paymentDetails?.backDniImage}
              onChange={(image) =>
                handleChange("paymentDetails", { backDniImage: image })
              }
              noText
              buttonText={"Agregar imagen"}
              error={errors.backDniImage}
            />
          </Item>
          <Item label={"Banco"}>
            <SearchableDropDown
              rounded="md"
              options={BANK_NAME_LIST[locale as Locale].map((bank) => ({
                value: bank.code,
                label: bank.name,
              }))}
              value={
                getBankName(paymentDetails?.bankCode) || "Selecciona un banco"
              }
              onChange={(value) => {
                handleChange("paymentDetails", {
                  bankCode: value,
                });
              }}
              error={errors.bankCode}
            />
          </Item>
          {paymentDetails?.bankCode !== "-001" && (
            <>
              <Item label={"Tipo de cuenta"}>
                <SearchableDropDown
                  rounded="md"
                  options={BANK_ACCOUNT_TYPES}
                  onChange={(value) => {
                    handleChange("paymentDetails", {
                      bankAccountType: +value!,
                    });
                  }}
                  value={
                    getBankAccountTypeName(paymentDetails?.bankAccountType) ||
                    "Selecciona un tipo de cuenta"
                  }
                  error={errors.bankAccountType}
                />
              </Item>

              <Item label="CBU/CVU">
                <Input
                  placeholder="1111222233334444"
                  value={paymentDetails?.cbu}
                  type="number"
                  onChange={(event) =>
                    handleChange("paymentDetails", { cbu: event.target.value })
                  }
                  error={!!errors.cbu}
                  errorMessage={errors.cbu}
                />
              </Item>
            </>
          )}

          <Item label={"Titular de la cuenta"}>
            <Input
              placeholder="Juan Perez"
              value={paymentDetails?.cardholder}
              onChange={(event) =>
                handleChange("paymentDetails", {
                  cardholder: event.target.value,
                })
              }
              error={!!errors.cardholder}
              errorMessage={errors.cardholder}
            />
          </Item>
          {COUNTRIES_WITH_ALIAS.includes(locale) && (
            <Item label={"Alias"}>
              <Input
                placeholder="juan.perez"
                value={paymentDetails?.alias}
                onChange={(event) =>
                  handleChange("paymentDetails", { alias: event.target.value })
                }
                error={!!errors.alias}
                errorMessage={errors.alias}
              />
            </Item>
          )}
        </Row>
      </Container>
    </div>
  );
}
