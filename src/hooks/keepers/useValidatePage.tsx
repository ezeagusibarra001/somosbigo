import { SERVICES } from "@/constants/Services";
import { Keeper } from "@/types/keeper.types";
import { SearchForm } from "@/types/services.types";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

type PageKeeper = "map" | "host" | "checkout";

export const useValidatePage = (
  page: PageKeeper,
  form: SearchForm,
  selectedKeeper?: Keeper | null,
  qtyPets?: number
) => {
  const router = useRouter();
  const params = useParams();
  const serviceKey = params?.sid;

  const isServiceKeyValid =
    typeof serviceKey === "string" && serviceKey in SERVICES;

  const mapCondition =
    !form.address ||
    !form.checkin ||
    !form.checkout ||
    !form.selectedDays ||
    !isServiceKeyValid;

  const shouldRedirectMap = {
    map: mapCondition,
    host: mapCondition || !selectedKeeper,
    checkout:
      mapCondition ||
      !selectedKeeper ||
      !form.name ||
      !form.phone ||
      !qtyPets ||
      qtyPets === 0,
  };

  useEffect(() => {
    if (shouldRedirectMap[page]) {
      router.push("/");
    }
  }, []);
  return { isReady: !shouldRedirectMap[page] };
};
