import {
  ArrowPathRoundedSquareIcon,
  BanknotesIcon,
  CurrencyDollarIcon,
  InformationCircleIcon,
  ReceiptRefundIcon,
} from "@heroicons/react/24/outline";

export const getTransactionIcon = (type: string) => {
  switch (type) {
    case "income":
      return <CurrencyDollarIcon className="h-6 w-6" />;
    case "withdrawal":
      return <BanknotesIcon className="h-6 w-6 " />;
    case "refund":
      return <ReceiptRefundIcon className="h-6 w-6 " />;
    case "swap":
      return <ArrowPathRoundedSquareIcon className="h-6 w-6 " />;
    case "expired":
      return <InformationCircleIcon className="h-6 w-6 " />;
    default:
      return <CurrencyDollarIcon className="h-6 w-6 " />;
  }
};

export const translateType = (type: string): string => {
  switch (type) {
    case "income":
      return "Ingreso";
    case "withdrawal":
      return "Retiro";
    case "refund":
      return "Reembolso";
    case "swap":
      return "Intercambio";
    case "expired":
      return "Expirado";
    default:
      return type;
  }
};
