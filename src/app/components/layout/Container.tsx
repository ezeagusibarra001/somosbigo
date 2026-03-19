import { useApp } from "@/context/AppContext";
import Modal from "../Modal";
import { useContext, useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronRightIcon,
  SparklesIcon,
  BanknotesIcon,
  BoltIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import {
  KEEPER_COMMISSION_PERCENTAGE_STANDARD,
  KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE,
  KEEPER_SAVINGS_PERCENTAGE_MARKETPLACE,
} from "@/utils/app/orders";
import { api } from "@/config/axios.config";
import toast from "react-hot-toast";
import { AuthContext } from "@/context/AuthContext";

export default function Container({ children }: { children: React.ReactNode }) {
  const { userData } = useContext(AuthContext);
  const { cuidador } = useApp();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("mp-modal-dismissed");
    if (
      !!userData &&
      !!cuidador &&
      !cuidador?.hasMercadoPagoLinked &&
      !dismissed
    ) {
      setOpen(true);
    }
  }, [cuidador, userData]);

  const handleDismiss = (b: boolean) => {
    sessionStorage.setItem("mp-modal-dismissed", "true");
    setOpen(b);
  };

  const handleConnect = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/keepers/mercadopago/authorize");
      const authorizationUrl = res.data.resource.authorizationUrl;
      sessionStorage.setItem("mp-modal-dismissed", "true");
      window.open(authorizationUrl, "_blank");
      toast.success("Completa la autorización en la nueva pestaña");
      setOpen(false);
    } catch (error) {
      console.error("Error al autorizar:", error);
      toast.error("Error al iniciar conexión con MercadoPago");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-[100svh] mx-auto pb-4 bg-white`}>
      {children}
      <Modal open={open} setOpen={(b) => handleDismiss(b)} noButton>
        <div className="p-2 sm:p-4">
          {/* Header con logo */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary-400 to-blue-400 rounded-full blur-lg opacity-30 animate-pulse" />
              <Image
                src="/payments/mercado-pago.svg"
                alt="MercadoPago"
                width={64}
                height={64}
                className="relative"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">
              ¡Conectá MercadoPago y ganá más!
            </h2>
            <p className="text-gray-500 text-sm text-center mt-1">
              Maximizá tus ganancias como cuidador
            </p>
          </div>

          {/* Beneficio principal - Comisión */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 rounded-full">
                <BanknotesIcon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  Tu comisión disminuye del{" "}
                  {KEEPER_COMMISSION_PERCENTAGE_STANDARD}% al{" "}
                  {KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE}%
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-400 line-through">
                    {KEEPER_COMMISSION_PERCENTAGE_STANDARD}%
                  </span>
                  <span className="text-gray-400">→</span>
                  <span className="text-3xl font-bold text-green-600">
                    {KEEPER_COMMISSION_PERCENTAGE_MARKETPLACE}%
                  </span>
                </div>
              </div>
            </div>
            <p className="text-sm text-green-700 font-medium">
              ¡Ahorrás {KEEPER_SAVINGS_PERCENTAGE_MARKETPLACE}% en cada
              servicio!
            </p>
          </div>

          {/* Lista de beneficios */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="p-1.5 bg-blue-100 rounded-full flex-shrink-0">
                <BoltIcon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  Cobrá al instante
                </p>
                <p className="text-xs text-gray-600">
                  El dinero llega directo a tu cuenta de MercadoPago apenas el
                  cliente paga
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="p-1.5 bg-purple-100 rounded-full flex-shrink-0">
                <ShieldCheckIcon className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  Sin intermediarios
                </p>
                <p className="text-xs text-gray-600">
                  No tenés que esperar transferencias. Vos controlás tu dinero
                </p>
              </div>
            </div>

            {/* <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
              <div className="p-1.5 bg-amber-100 rounded-full flex-shrink-0">
                <SparklesIcon className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Más opciones de pago</p>
                <p className="text-xs text-gray-600">
                  Tus clientes pueden pagar con tarjeta, cuotas o saldo de MP
                </p>
              </div>
            </div> */}
          </div>

          {/* CTA */}
          <button
            onClick={handleConnect}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 w-full py-3 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-400 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] disabled:hover:scale-100 shadow-lg shadow-primary-500/25"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Conectando...
              </>
            ) : (
              <>
                <Image
                  src="/payments/mercado-pago.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                Vincular MercadoPago
                <ChevronRightIcon className="w-5 h-5" />
              </>
            )}
          </button>

          <button
            onClick={() => handleDismiss(false)}
            className="w-full mt-3 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Ahora no, gracias
          </button>
        </div>
      </Modal>
    </div>
  );
}
