"use client";

import Button from "@/app/components/Button";
import LoadingWrapper from "@/app/components/LoadingWrapper";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import {
  ArrowLeftIcon,
  ArrowPathIcon,
  BanknotesIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CreditCardIcon,
  UserCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Modal from "@/app/components/Modal";
import ConfiguracionSkeleton from "./components/ConfiguracionSkeleton";
import SomosBigoPlusCard from "./components/SomosBigoPlusCard";

interface MercadoPagoStatus {
  hasMercadoPagoLinked: boolean;
  mpLinkedAt: string | null;
}

export default function ConfiguracionCuidador() {
  const { userData, authenticated } = useContext(AuthContext);
  const router = useRouter();

  const [status, setStatus] = useState<MercadoPagoStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);

  const isKeeper = !!userData?.keeper;

  // Verificar si es cuidador
  useEffect(() => {
    if (authenticated && userData && !isKeeper) {
      toast("Para acceder a esta sección necesitas ser cuidador", {
        icon: "🐾",
      });
      router.push("/cuidador");
    }
  }, [authenticated, userData, isKeeper, router]);

  // Obtener estado de MP al montar
  useEffect(() => {
    if (isKeeper) {
      fetchStatus();
    }
  }, [isKeeper]);

  const fetchStatus = async () => {
    setLoadingStatus(true);
    try {
      const res = await api.get("/keepers/mercadopago/status");
      setStatus(res.data.resource);
    } catch (error) {
      console.error("Error al obtener estado:", error);
      toast.error("Error al obtener estado de MercadoPago");
    } finally {
      setLoadingStatus(false);
    }
  };

  const handleConnect = async () => {
    setActionLoading("connect");
    try {
      const res = await api.get("/keepers/mercadopago/authorize");
      const authorizationUrl = res.data.resource.authorizationUrl;
      window.open(authorizationUrl, "_blank");
      toast.success("Completa la autorización en la nueva pestaña");
    } catch (error) {
      console.error("Error al autorizar:", error);
      toast.error("Error al iniciar conexión con MercadoPago");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDisconnect = async () => {
    setActionLoading("disconnect");
    try {
      await api.delete("/keepers/mercadopago/link");
      toast.success("MercadoPago desvinculado correctamente");
      setShowDisconnectModal(false);
      await fetchStatus();
    } catch (error) {
      console.error("Error al desvincular:", error);
      toast.error("Error al desvincular MercadoPago");
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Loading o no es cuidador
  if (!authenticated || !isKeeper) {
    return <ConfiguracionSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
            <p className="text-gray-500 text-sm">
              Administra tus preferencias de pagos y perfil
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Columna Izquierda */}
          <div className="flex flex-col gap-6">
            {/* Card de MercadoPago */}
            <CardWrapper className="p-0">
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCardIcon className="w-5 h-5 text-gray-600" />
                    <h2 className="font-semibold text-gray-900">
                      Métodos de cobro
                    </h2>
                  </div>
                  <button
                    onClick={fetchStatus}
                    disabled={loadingStatus}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
                    title="Actualizar estado"
                  >
                    <ArrowPathIcon
                      className={`w-4 h-4 text-gray-500 ${loadingStatus ? "animate-spin" : ""}`}
                    />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <LoadingWrapper loading={loadingStatus} count={2} noDots>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={"/payments/mercado-pago.svg"}
                        alt={"MercadoPago Logo"}
                        width={40}
                        height={40}
                      />
                      <div>
                        <p className="font-medium text-gray-900">MercadoPago</p>
                        <p className="text-sm text-gray-500">
                          Recibí pagos de forma segura
                        </p>
                      </div>
                    </div>

                    {status?.hasMercadoPagoLinked ? (
                      <>
                        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                          <CheckCircleIcon className="w-5 h-5 text-green-600" />
                          <div>
                            <span className="font-medium text-green-700">
                              Cuenta vinculada
                            </span>
                            {status.mpLinkedAt && (
                              <p className="text-xs text-green-600">
                                Desde el {formatDate(status.mpLinkedAt)}
                              </p>
                            )}
                          </div>
                        </div>

                        <p className="text-sm text-gray-500">
                          Tu cuenta de MercadoPago está conectada. Podrás
                          recibir pagos de tus servicios directamente.
                        </p>

                        <Button
                          text="Desvincular cuenta"
                          variant="secondary"
                          color="red"
                          onClick={() => setShowDisconnectModal(true)}
                        />
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 p-3 bg-gray-100 rounded-lg">
                          <XCircleIcon className="w-5 h-5 text-gray-500" />
                          <span className="font-medium text-gray-600">
                            Sin vincular
                          </span>
                        </div>

                        <p className="text-sm text-gray-500">
                          Conecta tu cuenta de MercadoPago para poder recibir
                          pagos por tus servicios como cuidador.
                        </p>

                        <Button
                          text="Conectar con MercadoPago"
                          onClick={handleConnect}
                          isLoading={actionLoading === "connect"}
                        />
                      </>
                    )}
                  </div>
                </LoadingWrapper>
              </div>
            </CardWrapper>

            {/* Card de Navegación Rápida */}
            <CardWrapper className="p-0 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">Accesos rápidos</h2>
              </div>
              <Link
                href="/cuidador/perfil"
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <UserCircleIcon className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      Perfil de cuidador
                    </p>
                    <p className="text-sm text-gray-500">
                      Edita tus servicios, precios y disponibilidad
                    </p>
                  </div>
                </div>
                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
              </Link>
            </CardWrapper>
          </div>

          {/* Columna Derecha - SomosBigo Plus */}
          <div className="flex flex-col gap-6">
            <SomosBigoPlusCard />

            {/* Información adicional */}
            <CardWrapper className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <BanknotesIcon className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">
                    ¿Cómo funcionan las comisiones?
                  </h3>
                  <p className="text-sm text-gray-500">
                    Sin Plus, SomosBigo cobra una pequeña comisión por cada
                    servicio. Con Plus, te quedás con el 100% de lo que cobrás.
                  </p>
                </div>
              </div>
            </CardWrapper>
          </div>
        </div>
      </div>

      {/* Modal de confirmación para desvincular */}
      <Modal
        open={showDisconnectModal}
        setOpen={setShowDisconnectModal}
        noButton
      >
        <div className="p-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-red-100 rounded-full">
              <XCircleIcon className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Desvincular MercadoPago
            </h3>
          </div>

          <p className="text-gray-600 mb-6">
            ¿Estás seguro que querés desvincular tu cuenta de MercadoPago? Si la
            desvinculás, SomosBigo cobrará por vos y luego te transferirá el
            dinero.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              text="Cancelar"
              onClick={() => setShowDisconnectModal(false)}
            />
            <Button
              text="Sí, desvincular"
              color="red"
              variant="secondary"
              onClick={handleDisconnect}
              isLoading={actionLoading === "disconnect"}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
