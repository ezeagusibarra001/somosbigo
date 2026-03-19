import banksMX from "../data/monnet/mx/banks.json";
import banksAR from "../data/monnet/ar/banks.json";

export const BANK_ACCOUNT_TYPES = [
  {
    value: 1,
    label: "Cuenta corriente",
  },
  {
    value: 2,
    label: "Caja de ahorro",
  },
];

export const BANK_NAME_LIST = {
  ar: banksAR,
  mx: banksMX,
};
