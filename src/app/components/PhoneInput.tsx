import { useApp } from "@/context/AppContext";
import { PhoneInput as Phone } from "react-international-phone";

interface PhoneInput {
  onChange: (phone: string) => void;
  value?: string;
  label?: string;
  error?: string;
}

export default function PhoneInput({
  onChange,
  value,
  label,
  error,
}: PhoneInput) {
  const { locale } = useApp();

  return (
    <div className="w-full">
      {label && <p className="pb-2 font-regular">{label}</p>}
      <Phone
        className="w-full"
        inputClassName="w-full"
        inputProps={{
          style: {
            height: "2.5rem",
            borderColor: "#ACACAC",
          },
        }}
        defaultCountry={locale}
        disableFormatting
        value={value || ""}
        forceDialCode
        onChange={(phone) => {
          onChange(phone);
        }}
      />
      {error && <p className="text-xs mt-1 text-red-500">{error}</p>}
    </div>
  );
}
