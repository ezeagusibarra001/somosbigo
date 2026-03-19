"use client";

import { api } from "@/config/axios.config";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { z } from "zod";
import {
  CheckoutFormData,
  checkoutSchema,
  partialCheckoutSchema,
} from "./schema/checkout";
import { classNames } from "@/utils/app/className";

type PaymentPayload = {
  payinMethod: string;
  orderId: string | null;
  [key: string]: string | null;
};

type PaymentMethodField = {
  name: string;
  placeholder: string;
  type: string;
};

type PaymentMethod = {
  id: string;
  name: string;
  image: string;
  countries: {
    [key: string]: {
      endpoint: string;
      fields?: PaymentMethodField[];
    };
  };
};

const paymentMethods: PaymentMethod[] = [
  {
    id: "TCTD",
    name: "Tarjeta de Crédito/Débito",
    image: "/payments/credit-card.svg",
    countries: {
      // ar: { endpoint: "/monnet/checkout" },
      mx: { endpoint: "/monnet/checkout" },
    },
  },
  {
    id: "BankTransfer",
    name: "Transferencia Bancaria",
    image: "/payments/bank-transfer.svg",
    countries: {
      // ar: {
      //   endpoint: "/monnet/checkout",
      //   fields: [
      //     { name: "cbu", placeholder: "CBU", type: "text" },
      //     { name: "cuil", placeholder: "CUIL", type: "text" },
      //   ],
      // },
      mx: { endpoint: "/monnet/checkout" },
    },
  },
  {
    id: "MercadoPago",
    name: "Mercado Pago",
    image: "/payments/mercado-pago.svg",
    countries: {
      ar: { endpoint: "/mercadopago/checkout" },
    },
  },
];

export default function Checkout() {
  const { locale } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const oid = searchParams.get("oid");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [formData, setFormData] = useState<Partial<CheckoutFormData>>({});
  const [availableMethods, setAvailableMethods] = useState<PaymentMethod[]>([]);
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof CheckoutFormData, string>>
  >({});

  useEffect(() => {
    setAvailableMethods(
      paymentMethods.filter((method) => method.countries[locale])
    );
  }, [locale]);

  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method);
    setFormData({});
    setFormErrors({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    try {
      partialCheckoutSchema.parse({ [name]: value });
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        setFormErrors((prev) => ({ ...prev, [name]: error.errors[0].message }));
      }
    }
  };

  const validateForm = (fields: PaymentMethodField[]): boolean => {
    const fieldsToValidate = fields.reduce((acc, field) => {
      acc[field.name as keyof CheckoutFormData] =
        formData[field.name as keyof CheckoutFormData] || "";
      return acc;
    }, {} as Partial<CheckoutFormData>);

    try {
      checkoutSchema.parse(fieldsToValidate);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors = error.errors.reduce(
          (acc, err) => {
            acc[err.path[0] as keyof CheckoutFormData] = err.message;
            return acc;
          },
          {} as Partial<Record<keyof CheckoutFormData, string>>
        );
        setFormErrors(newErrors);
      }
      return false;
    }
  };

  const handlePayment = async () => {
    try {
      const selectedMethod = availableMethods.find(
        (method) => method.id === paymentMethod
      );
      if (!selectedMethod) {
        throw new Error("Método de pago no válido");
      }

      if (selectedMethod.countries[locale].fields) {
        const isValid = validateForm(selectedMethod.countries[locale].fields!);
        if (!isValid) {
          toast.error("Por favor, corrige los errores en el formulario");
          return;
        }
      }

      toast.loading("Procesando pago...");

      const payload: PaymentPayload = {
        payinMethod: paymentMethod,
        orderId: oid,
        ...formData,
      };

      const { data } = await api.post(
        selectedMethod.countries[locale].endpoint,
        payload
      );
      router.push(data.resource);
    } catch (error) {
      console.error(error);
      toast.dismiss();
    }
  };

  useEffect(() => {
    // Si hay un solo método de pago disponible, seleccionarlo automáticamente
    if (availableMethods.length === 1) {
      const singleMethod = availableMethods[0];
      setPaymentMethod(singleMethod.id); // Seleccionarlo
      setFormData({});
      setFormErrors({});

      // Si el método no tiene campos adicionales, proceder automáticamente
      if (isFormValid()) {
        handlePayment();
      }
    }
  }, [availableMethods, locale]);

  const renderExtraFields = () => {
    const selectedMethod = availableMethods.find(
      (method) => method.id === paymentMethod
    );

    if (!selectedMethod?.countries[locale]?.fields) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
      >
        <h2 className="text-lg font-medium mb-4 text-gray-700">
          Información adicional:
        </h2>
        <div className="space-y-4">
          {selectedMethod?.countries[locale]?.fields?.map((field) => (
            <div key={field.name} className="space-y-1">
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name as keyof CheckoutFormData] || ""}
                onChange={handleInputChange}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  formErrors[field.name as keyof CheckoutFormData]
                    ? "border-red-500"
                    : ""
                }`}
              />
              {formErrors[field.name as keyof CheckoutFormData] && (
                <p className="text-red-500 text-sm">
                  {formErrors[field.name as keyof CheckoutFormData]}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  const isFormValid = () => {
    const selectedMethod = availableMethods.find(
      (method) => method.id === paymentMethod
    );

    const requiredFields = selectedMethod?.countries[locale]?.fields?.map(
      (field) => field.name
    );

    if (!requiredFields) {
      return true;
    }

    return requiredFields.every(
      (field) =>
        formData[field as keyof CheckoutFormData] &&
        !formErrors[field as keyof CheckoutFormData]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center bg-background p-4"
    >
      <div className="max-w-lg w-full bg-white p-8 rounded-lg shadow-lg">
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-3xl font-bold mb-2 text-center text-gray-800"
        >
          Pago de Reserva
        </motion.h1>
        <p className="text-center text-gray-600 mb-6">
          Estás a punto de completar el pago de tu reserva. Por favor, elige tu
          método de pago preferido.
        </p>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Selecciona el método de pago:
          </h2>
          <div
            className={classNames(
              "grid grid-cols-1 gap-4",
              availableMethods.length === 3 ? "lg:grid-cols-3" : "",
              availableMethods.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-1"
            )}
          >
            {availableMethods.map((method) => (
              <motion.button
                key={method.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePaymentMethodChange(method.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === method.id
                    ? "border-primary-500 bg-primary-100"
                    : "border-gray-200 hover:border-primary-300"
                }`}
              >
                <Image
                  src={method.image}
                  alt={method.name}
                  width={48}
                  height={48}
                  className="mb-2"
                />
                <span className="text-sm font-medium text-gray-700">
                  {method.name}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {renderExtraFields()}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePayment}
          disabled={!paymentMethod || !isFormValid()}
          className={`w-full py-3 px-4 bg-primary-500 text-white font-medium rounded-lg 
                     hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500
                     transition-colors ${(!paymentMethod || !isFormValid()) && "opacity-50 cursor-not-allowed"}`}
        >
          Ir a Pagar
        </motion.button>
      </div>
    </motion.div>
  );
}
