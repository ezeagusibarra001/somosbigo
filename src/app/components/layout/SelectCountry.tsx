"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Col from "../Col";
import { countries } from "@/constants/Global";
import { usePathname, useRouter } from "next/navigation";
import { useGeoRedirect } from "@/hooks/useGeoRedirect";

export default function EnhancedCountrySelector() {
  useGeoRedirect();
  const pathname = usePathname();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleCountryClick = (country: (typeof countries)[0]) => {
    if (!country.available) {
      setErrorMessage(
        `Lo sentimos, ${country.name} no está disponible. ¡Pronto podrás acceder!`
      );
      return;
    }
    setErrorMessage(null);

    // Obtener los parámetros actuales de la URL
    const currentParams = new URLSearchParams(window.location.search);

    // Construir la nueva URL con el pathname y los parámetros
    const newUrl = new URL(`${country.url}${pathname}`, window.location.origin);
    newUrl.search = currentParams.toString(); // Agregar los parámetros actuales a la nueva URL

    // Redirigir a la nueva URL
    router.push(newUrl.toString());
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 text-white flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/20 rounded-full"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Animated Logo */}
      <motion.div
        className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-lg z-50 cursor-pointer"
        whileHover={{
          rotateY: 180,
          transition: { duration: 1, ease: "easeInOut" },
        }}
      >
        <img
          src="/logos/logo_desc_violeta.png"
          alt="SomosBigo Logo"
          className="h-12 md:h-16"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 w-full max-w-md shadow-2xl mt-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Col gap="sm">
          <div className="space-y-2">
            <h1 className="font-bold text-4xl md:text-5xl text-center text-white leading-tight">
              Bienvenido
            </h1>
            <p className="font-medium text-lg md:text-xl text-center text-white/90">
              Selecciona tu país
            </p>
          </div>
          <ul className="space-y-2">
            {countries.map((country) => (
              <motion.li
                key={country.code}
                className={`flex items-center justify-between px-4 py-2 rounded-xl transition duration-200 cursor-pointer ${
                  country.available
                    ? "hover:bg-white/20"
                    : "opacity-50 cursor-not-allowed"
                }`}
                onClick={() => handleCountryClick(country)}
                whileHover={country.available ? { scale: 1.03 } : {}}
                whileTap={country.available ? { scale: 0.98 } : {}}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{country.flag}</span>
                  <span className="text-lg md:text-xl text-white">
                    {country.name}
                  </span>
                </div>
                {country.available && (
                  <ChevronRightIcon className="w-6 h-6 opacity-100" />
                )}
              </motion.li>
            ))}
          </ul>
          {errorMessage && (
            <motion.div
              className="p-4 bg-red-500/20 text-red-300 text-sm rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p>{errorMessage}</p>
            </motion.div>
          )}
        </Col>
      </motion.div>
    </div>
  );
}
