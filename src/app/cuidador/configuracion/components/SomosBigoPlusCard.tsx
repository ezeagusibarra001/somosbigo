"use client";

import {
  BanknotesIcon,
  CheckCircleIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import Modal from "@/app/components/Modal";
import { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "@/context/AuthContext";

const PLUS_BENEFITS = [
  "0% de comisión por parte de SomosBigo",
  "Configurá al 100% tus formas de cobro",
  "Ofrecé pagos en efectivo a tus clientes",
  "Reducí o eliminá la tarifa de servicio al cliente",
];

export default function SomosBigoPlusCard() {
  const { userData } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const handleSubscribe = async () => {
    setOpen(true);
    const email = userData?.email || "";
    const displayName = userData?.displayName || userData?.firstName || "";
    const country = userData?.country || "";
    const phoneNumber = userData?.phone || "";
    const address = userData?.locations?.[0]?.address || "";
    const lat = userData?.locations?.[0]?.lat || null;
    const lng = userData?.locations?.[0]?.lng || null;

    // Enviar a la sheet
    try {
      await axios.post("/api/save-sheet?sheet=white-list", {
        email,
        name: displayName,
        phone: phoneNumber,
        address,
        lat,
        lng,
        country,
        somosBigoPlus: "SI",
      });
    } catch (e) {
      // Silenciar error, no bloquear el flujo
    }
  };

  const handleWpp = async () => {
    const phone = "5491160569271";
    const email = userData?.email || "";

    const msg = encodeURIComponent(
      `¡Hola! Quiero enterarme cuando Bigo Plus esté disponible. Mi email es: ${email}`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
    setOpen(false);
  };

  return (
    <>
      <div className="rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 text-white border border-primary-500/30 shadow-lg">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300" />
            <h2 className="text-lg sm:text-xl font-bold">Bigo Plus</h2>
          </div>

          <p className="text-primary-100 text-sm sm:text-base mb-4 sm:mb-6">
            Llevá tu perfil de cuidador al siguiente nivel y maximizá tus
            ganancias.
          </p>

          <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
            {PLUS_BENEFITS.map((benefit, index) => (
              <li key={index} className="flex items-start gap-2 sm:gap-3">
                <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm">{benefit}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSubscribe}
            className="w-full py-2.5 sm:py-3 px-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <SparklesIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            Suscribirse a Plus
          </button>
        </div>

        {/* Footer decorativo */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-primary-900/30 border-t border-primary-500/30 rounded-b-lg">
          <div className="flex items-center gap-2 text-primary-200 text-xs sm:text-sm">
            <BanknotesIcon className="w-4 h-4 flex-shrink-0" />
            <span>Cancelá cuando quieras, sin compromiso</span>
          </div>
        </div>
      </div>

      {/* Modal de lista de espera */}
      <Modal open={open} setOpen={setOpen} noButton>
        <div className="p-2 sm:p-4 text-center">
          <SparklesIcon className="w-8 h-8 mx-auto text-yellow-400 mb-2" />
          <h2 className="text-lg font-bold mb-2 text-gray-900">
            Bigo Plus aún no está disponible
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            ¡Pero podés anotarte en la lista de espera y te avisamos cuando esté
            disponible!
          </p>
          <button
            onClick={handleWpp}
            className="w-full py-2.5 sm:py-3 px-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <SparklesIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            Anotarme por WhatsApp
          </button>
        </div>
      </Modal>
    </>
  );
}
