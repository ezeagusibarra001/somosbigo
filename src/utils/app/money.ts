import { Locale } from "@/constants/Global";

export const formatCurrency = (
  amount?: number,
  decimales = 0,
  locale: Locale | "en-US" = "en-US" // Locale por defecto
): string => {
  try {
    const CURRENCY_MAP = {
      ar: {
        currency: "ARS",
        minimumFractionDigits: decimales,
      },
      mx: {
        currency: "MXN",
        minimumFractionDigits: decimales,
      },
      "en-US": {
        currency: "USD",
        minimumFractionDigits: decimales,
      },
    };

    const selectedCurrency = CURRENCY_MAP[locale];

    if (!amount) return "";

    const formattedCurrency = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: selectedCurrency.currency,
      minimumFractionDigits: selectedCurrency.minimumFractionDigits,
    }).format(amount);

    return formattedCurrency;
  } catch (error) {
    // Fallback: Default formatting
    if (!amount) return "";
    const formattedCurrency = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD", // Default fallback currency
      minimumFractionDigits: decimales,
    }).format(amount);

    return formattedCurrency;
  }
};
