import { KeeperProfile, PetServiceData } from "@/types/keeper.types";
import { ServiceSchedule, Time } from "@/types/schedules.types";
import { Pet } from "@/types/pets.types";
import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  Dispatch,
  SetStateAction,
  useMemo,
} from "react";
import { useApp } from "@/context/AppContext";
import { getDayOfWeek } from "@/utils/app/dates";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { SERVICES, SERVICES_ID } from "@/constants/Services";
import { useParams, useSearchParams } from "next/navigation";
import { oneIfZeroElse } from "@/utils/app/numbers";
import { Coupon } from "@/types/discounts.types";
import { calculateServiceFee } from "@/utils/app/orders";

interface SearchContextType {
  targetService: PetServiceData | undefined;
  setTargetService: Dispatch<SetStateAction<PetServiceData | undefined>>;
  searchKeeper: KeeperProfile | undefined;
  setSearchKeeper: Dispatch<SetStateAction<KeeperProfile | undefined>>;
  timeForm: Time | undefined;
  setTimeForm: Dispatch<SetStateAction<Time | undefined>>;
  selectedPets: Pet[];
  toggleSelectedPet: (pet: Pet) => void;
  daysOfWeek: number[];
  schedules: ServiceSchedule[];
  setSchedules: Dispatch<SetStateAction<ServiceSchedule[]>>;
  initializeStates: (sid: string, kid: string) => Promise<void>;
  realPrice: number | undefined;
  qtyOfServices: number;
  price: number;
  discount: number;
  setDiscount: Dispatch<SetStateAction<number>>;
  paidPrice: number;
  code: string;
  setCode: Dispatch<SetStateAction<string>>;
  coupon: Coupon | undefined;
  setCoupon: Dispatch<SetStateAction<Coupon | undefined>>;
  saveStateToSessionStorage: () => void;
  loadStateFromSessionStorage: () => void;
  serviceCharge: number;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const searchParams = useSearchParams();
  const sid = searchParams.get("sid") as keyof typeof SERVICES_ID;
  const serviceKey = SERVICES_ID[sid] as keyof typeof SERVICES;
  const { form } = useApp();
  const [targetService, setTargetService] = useState<PetServiceData>();
  const [searchKeeper, setSearchKeeper] = useState<KeeperProfile | undefined>();
  const [timeForm, setTimeForm] = useState<Time | undefined>();
  const [selectedPets, setSelectedPets] = useState<Pet[]>([]);
  const [discount, setDiscount] = useState(0);
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState<Coupon | undefined>();

  const saveStateToSessionStorage = () => {
    const state = {
      targetService,
      searchKeeper,
      timeForm,
      selectedPets,
      discount,
      code,
      coupon,
      schedules,
    };
    sessionStorage.setItem("searchState", JSON.stringify(state));
  };

  const loadStateFromSessionStorage = () => {
    const savedState = sessionStorage.getItem("searchState");

    if (savedState) {
      const parsedState = JSON.parse(savedState);

      if (parsedState.targetService) {
        setTargetService(parsedState.targetService);
      }
      if (parsedState.searchKeeper) {
        setSearchKeeper(parsedState.searchKeeper);
      }
      if (parsedState.timeForm) {
        setTimeForm(parsedState.timeForm);
      }
      if (parsedState.selectedPets) {
        setSelectedPets(parsedState.selectedPets);
      }
      if (parsedState.discount) {
        setDiscount(parsedState.discount);
      }
      if (parsedState.code) {
        setCode(parsedState.code);
      }
      if (parsedState.coupon) {
        setCoupon(parsedState.coupon);
      }
      if (parsedState.schedules) {
        setSchedules(parsedState.schedules);
      }
    }
  };

  const toggleSelectedPet = (pet: Pet) => {
    setSelectedPets((prevSelectedPets) => {
      const isSelected = prevSelectedPets.some(
        (selectedPet) => selectedPet.id === pet.id
      );
      if (isSelected) {
        return prevSelectedPets.filter(
          (selectedPet) => selectedPet.id !== pet.id
        );
      } else {
        return [...prevSelectedPets, pet];
      }
    });
  };

  const daysOfWeek = useMemo(() => {
    return Array.from(new Set(form.selectedDays.map(getDayOfWeek))).sort(
      (a, b) => a - b
    );
  }, [form]);

  const [schedules, setSchedules] = useState(() => {
    return daysOfWeek.map((day) => ({
      day,
      time: [""],
    }));
  });

  const initializeStates = async (sid: string, kid: string) => {
    try {
      const params = {
        keeperId: kid,
        petServiceId: sid,
      };

      // Filtra los parámetros con valores nulos o indefinidos
      const filteredParams = Object.fromEntries(
        Object.entries(params).filter(([_, value]) => value != null)
      );

      const queryParams = new URLSearchParams(filteredParams);

      const { data } = await api.get(
        `/profile?${queryParams.toString()}&attributes=*`
      );

      const kepper: KeeperProfile = data.resource;
      setTargetService(kepper.services.find((s) => s.petServiceId === sid));
      setSearchKeeper(kepper);
    } catch (error) {
      console.error(error);
    }
  };

  const price = useMemo(() => {
    const keeperPrice = searchKeeper?.services.find(
      (s) => s.petServiceId === sid
    )?.price;
    return keeperPrice ? Number(keeperPrice) : 1;
  }, [searchKeeper, sid]);

  const totalVisits = form.selectedDays.length * parseInt(form.howMany);

  const daysMultiplier = {
    alojamiento: form.selectedDays.length - 1,
    paseos: totalVisits * selectedPets.length,
    "visitas-en-casa": totalVisits,
    "guarderia-de-dia": form.selectedDays.length,
  };

  const shouldHasBonus = {
    alojamiento: false,
    paseos: false,
    "visitas-en-casa": selectedPets.length > 1,
    "guarderia-de-dia": false,
  };

  const priceMap = {
    alojamiento: daysMultiplier[serviceKey] * price * selectedPets.length,
    paseos:
      (daysMultiplier[serviceKey] - oneIfZeroElse(shouldHasBonus[serviceKey])) *
      price *
      selectedPets.length,
    "visitas-en-casa": daysMultiplier[serviceKey] * price,
    "guarderia-de-dia":
      daysMultiplier[serviceKey] * price * selectedPets.length,
  };

  const realPrice = useMemo(() => {
    if (!price || !searchKeeper || !serviceKey) {
      return;
    }
    return priceMap[serviceKey];
  }, [form, price, shouldHasBonus, priceMap]);

  const qtyOfServices = daysMultiplier[serviceKey];

  const paidPrice = useMemo(() => {
    return (realPrice || 0) * (1 - discount / 100);
  }, [realPrice, discount]);

  const serviceCharge = useMemo(() => {
    return calculateServiceFee(paidPrice || 0);
  }, [paidPrice]);

  return (
    <SearchContext.Provider
      value={{
        targetService,
        setTargetService,
        searchKeeper,
        setSearchKeeper,
        timeForm,
        setTimeForm,
        selectedPets,
        toggleSelectedPet,
        daysOfWeek,
        schedules,
        setSchedules,
        initializeStates,
        realPrice,
        qtyOfServices,
        price,
        discount,
        setDiscount,
        paidPrice,
        code,
        setCode,
        coupon,
        setCoupon,
        saveStateToSessionStorage,
        loadStateFromSessionStorage,
        serviceCharge,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error("Search must be used within a SearchProvider");
  }
  return context;
};
