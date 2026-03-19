import PeriodAndLocation from "@/app/components/home/searchFormStepper/searchKeepers/PeriodAndLocation";
import PetsBudgetAndMessage from "@/app/components/home/searchFormStepper/publishSimpleOrder/PetsBudgetAndMessage";
import ServiceSelector from "@/app/components/home/searchFormStepper/searchKeepers/ServiceSelector";
import {
  PathConfig,
  SearchKeeperState,
  StepperConfig,
} from "@/types/searchStepper.types";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import PetsSelected from "@/app/components/home/searchFormStepper/searchKeepers/PetsSelected";
import {
  periodAndLocationSchema,
  petsBudgetAndMessageSchema,
  petsSelectedSchema,
} from "@/app/components/home/searchFormStepper/searchKeepers/validationSchema";
import { useRouter } from "next/navigation";
import { getPetTypeString } from "@/utils/app/array";
import { useApp } from "./AppContext";
import { PET_SIZE } from "@/constants/Services";
import { determineServiceType } from "@/utils/app/search/search";
import { api } from "@/config/axios.config";
import toast from "react-hot-toast";
import { AuthContext } from "./AuthContext";
import { convertToISO8601 } from "@/utils/app/dates";

type SearchFormContextType = {
  STEPPER_CONFIG: StepperConfig;
  currentStepIndex: number;
  currentPath: keyof StepperConfig;
  handlePrevStep: () => void;
  handleOptionClick: (nextPath: keyof StepperConfig) => void;
  handleNextStep: () => void;
  searchKeeperState: SearchKeeperState;
  setSearchKeeperState: React.Dispatch<React.SetStateAction<SearchKeeperState>>;
  loading: boolean;
  canPublishSimpleOrder: () => boolean;
  handlePublishSimpleOrder: () => Promise<void>;
};

const SearchFormContext = createContext<SearchFormContextType | undefined>(
  undefined
);

type SearchFormContextProviderProps = {
  children: ReactNode;
};

export const SearchFormContextProvider: React.FC<
  SearchFormContextProviderProps
> = ({ children }) => {
  const router = useRouter();
  const { userData } = useContext(AuthContext);
  const { setForm } = useApp();

  const [loading, setLoading] = useState(false);

  const STEPPER_CONFIG: StepperConfig = {
    start: {
      title: "¿Cómo podemos ayudarte hoy?",
      options: [
        {
          title: "Publicar solicitud",
          subtitle:
            "Describe tus necesidades y recibe propuestas de cuidadores disponibles.",
          next: "publishSimpleOrder",
        },
        {
          title: "Buscar cuidador",
          subtitle:
            "Explora cuidadores disponibles y elige al ideal para tu mascota.",
          next: "searchKeepers",
        },
      ],
    },
    searchKeepers: {
      steps: [
        {
          title: "Estoy buscando servicio de:",
          component: <ServiceSelector />,
          next: "next",
        },
        {
          title: "¿En donde y en qué periodo lo necesitas?",
          component: <PeriodAndLocation />,
          next: "next",
          hasNextButton: "Siguiente",
          canPass: () => {
            const result = periodAndLocationSchema.safeParse(searchKeeperState);
            return result.success;
          },
        },
        {
          title: "Elige a tus mascotas",
          component: <PetsSelected />,
          hasNextButton: "Buscar",
          next: "finish",
          canPass: () => {
            const result = petsSelectedSchema.safeParse(searchKeeperState);
            return result.success;
          },
        },
      ],
    },
    publishSimpleOrder: {
      steps: [
        {
          title: "Estoy buscando servicio de:",
          component: <ServiceSelector />,
          next: "next",
        },
        {
          title: "¿En donde y en qué periodo lo necesitas?",
          component: <PeriodAndLocation />,
          next: "next",
          hasNextButton: "Siguiente",
          canPass: () => {
            const result = periodAndLocationSchema.safeParse(searchKeeperState);
            return result.success;
          },
        },
        {
          title: "Elige a tus mascotas y define tu presupuesto diario",
          component: <PetsBudgetAndMessage />,
          next: "finish",
          hasNextButton: "Publicar",
          canPass: () => {
            const result =
              petsBudgetAndMessageSchema.safeParse(searchKeeperState);
            return result.success;
          },
        },
      ],
    },
  };

  const canPublishSimpleOrder = () => {
    const result1 = periodAndLocationSchema.safeParse(searchKeeperState);
    const result2 = petsBudgetAndMessageSchema.safeParse(searchKeeperState);
    return result1.success && result2.success;
  };

  // Estado para controlar el índice del paso actual
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  // Estado para controlar la ruta actual
  const [currentPath, setCurrentPath] = useState<keyof StepperConfig>("start");

  // Estado para la busqueda de servicios
  const [searchKeeperState, setSearchKeeperState] = useState<SearchKeeperState>(
    {
      petService: "",
      locationService: "",
      selectedDays: [],
      checkin: "",
      checkout: "",
      selectedPets: [],
      location: null,
      pets: [],
      message: "",
      budget: [10000],
      isMultipleDates: false,
      serviceExecutions: "1",
      name: "",
      phone: "",
    }
  );

  // Precargar datos del usuario
  useEffect(() => {
    if (userData && (!searchKeeperState.name || !searchKeeperState.phone)) {
      setSearchKeeperState({
        ...searchKeeperState,
        name:
          searchKeeperState.name ||
          `${userData.firstName || ""} ${userData.lastName || ""}`.trim(),
        phone: searchKeeperState.phone || userData.phone || "",
      });
    }
  }, [userData, searchKeeperState.name, searchKeeperState.phone]);

  // Funcion para elegir el camino del stepper
  const handleOptionClick = (nextPath: keyof StepperConfig) => {
    setCurrentPath(nextPath);
    setCurrentStepIndex(0);
  };

  // Función para retroceder un paso
  const handlePrevStep = (): void => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    } else {
      setCurrentPath("start");
    }
  };

  // Función para avanzar un paso
  const handleNextStep = async () => {
    const currentConfig = STEPPER_CONFIG[currentPath] as PathConfig;
    if (
      currentConfig?.steps &&
      currentStepIndex < currentConfig.steps.length - 1
    ) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      if (currentPath === "searchKeepers") {
        handleSearchKeepers();
      }

      if (currentPath === "publishSimpleOrder") {
        await handlePublishSimpleOrder();
      }
    }
  };

  const handleSearchKeepers = () => {
    setForm({
      selectedDays: searchKeeperState.selectedDays,
      address: searchKeeperState.location,
      checkin: searchKeeperState.checkin,
      checkout: searchKeeperState.checkout,
      howMany: "1",
      maxPetSize:
        PET_SIZE[
          (searchKeeperState.selectedPets.find((sp) => !!sp.size)
            ?.size as keyof typeof PET_SIZE) || "Pequeño"
        ],
    });
    router.push(
      `/search/${determineServiceType(searchKeeperState)}?type=${getPetTypeString(searchKeeperState.selectedPets)}`
    );
  };

  const handlePublishSimpleOrder = async () => {
    try {
      setLoading(true);
      const payload = {
        paidPrice: 0,
        realPrice: 0,
        status: "interview",
        petServiceId: searchKeeperState.petService,
        address: searchKeeperState.location?.address,
        lat: searchKeeperState.location?.location.lat,
        lng: searchKeeperState.location?.location.lng,
        name: searchKeeperState.name,
        phone: searchKeeperState.phone,
        selectedDays: searchKeeperState.selectedDays.map((d) =>
          convertToISO8601(d)
        ),
        pets: searchKeeperState.pets.map((p) => p.id),
        budget: searchKeeperState.budget[0],
        message: searchKeeperState.message,
        serviceExecutions: parseInt(searchKeeperState.serviceExecutions),
      };
      const { data } = await api.post("/orders", payload);
      router.push(`/simple-orders/${data.resource.id}`);
      toast.success("Tu solicitud fue publicada con éxito.");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const contextValue: SearchFormContextType = {
    STEPPER_CONFIG,
    currentStepIndex,
    currentPath,
    handlePrevStep,
    handleOptionClick,
    handleNextStep,
    searchKeeperState,
    setSearchKeeperState,
    loading,
    canPublishSimpleOrder,
    handlePublishSimpleOrder,
  };

  return (
    <SearchFormContext.Provider value={contextValue}>
      {children}
    </SearchFormContext.Provider>
  );
};

export const useSearchForm = () => {
  const context = useContext(SearchFormContext);

  if (!context) {
    throw new Error(
      "useSearchForm must be used within a SearchFormContextProvider"
    );
  }

  return context;
};
