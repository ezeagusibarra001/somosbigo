const isDevelopment = process.env.NODE_ENV === "development";
export const BASE_URL = isDevelopment
  ? process.env.NEXT_PUBLIC_API_URL_DEV
  : process.env.NEXT_PUBLIC_API_URL;

export const COMMISSION = 12.5;
export const SERVICE_CHARGE = 12.5;

export const LOCALES = {
  ar: "ar",
  mx: "mx",
  global: "global",
};

export type Locale = Exclude<keyof typeof LOCALES, "global">;

export const DEFAULT_LOCALE = LOCALES.ar;

type Env = "development" | "production" | "testing";
export const ENV: Env = (process.env.NEXT_PUBLIC_ENV as Env) || "development";

export const DOMAINS = {
  development: {
    ar: "http://ar.local.somosbigo.com:3000",
    mx: "http://mx.local.somosbigo.com:3000",
  },
  testing: {
    ar: "https://ar.dev.somosbigo.com",
    mx: "https://mx.dev.somosbigo.com",
  },
  production: {
    ar: "https://ar.somosbigo.com",
    mx: "https://mx.somosbigo.com",
  },
};

export const PAYMENT_DETAILS = {
  ar: {
    accountNumberLength: 22,
  },
  mx: {
    accountNumberLength: 18,
  },
};

export const COUNTRIES_WITH_ALIAS = ["ar"];

export const countries = [
  {
    name: "Argentina",
    flag: "🇦🇷",
    code: "AR",
    available: true,
    url: DOMAINS[ENV].ar,
  },
  {
    name: "México",
    flag: "🇲🇽",
    code: "MX",
    available: true,
    url: DOMAINS[ENV].mx,
  },
  // { name: "Colombia", flag: "🇨🇴", code: "CO", available: false, url: null },
  // { name: "España", flag: "🇪🇸", code: "ES", available: false, url: null },
];
