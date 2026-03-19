import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";
import { openLoadingToast, closeLoadingToast } from "@/utils/app/toast";
import { Schedule, ScheduleTime } from "@/types/schedules.types";
import {
  AboutYou,
  Accommodation,
  KEEPER_STEPS,
  KeeperPhoto,
  PaymentDetails,
  PetServiceData,
} from "@/types/keeper.types";
import { api } from "@/config/axios.config";
import { ServicesNames } from "@/types/global.types";
import { SERVICES } from "@/constants/Services";
import { minTarifasCuidadores } from "@/constants/Cuidadores";
import { uploadFileToServer } from "@/utils/app/images";
import { useSearchParams } from "next/navigation";

export type Steps = 0 | 1 | 2 | 3 | 4 | 5;
interface KeeperContextType {
  activeTab: Steps;
  setActiveTab: Dispatch<SetStateAction<Steps>>;
  handleNextStep: (onlySave?: boolean) => Promise<void>;
  schedules?: Schedule;
  setSchedules: Dispatch<SetStateAction<Schedule | undefined>>;
  handleChange: <K extends keyof StatesMap>(
    state: K,
    updates: Partial<StatesMap[K]["s"]>
  ) => void;
  aboutYou?: AboutYou;
  services?: PetServiceData[];
  handleUpdateService: (type: keyof typeof SERVICES) => void;
  handleUpdateServiceTarifa: (
    type: ServicesNames,
    key: string,
    value: any
  ) => void;
  setServices: Dispatch<SetStateAction<PetServiceData[] | undefined>>;
  targetService?: PetServiceData;
  setTargetService: Dispatch<SetStateAction<PetServiceData | undefined>>;
  paymentDetails?: PaymentDetails;
  accommodation?: Accommodation;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  disabled: boolean;
  setDisabled: Dispatch<SetStateAction<boolean>>;
  refreshStates: () => void;
  saveDisabled: boolean;
  setSaveDisabled: Dispatch<SetStateAction<boolean>>;
}

const KeeperContext = createContext<KeeperContextType | undefined>(undefined);

interface KeeperProvider {
  children: ReactNode;
  activeTab: Steps;
  setActiveTab: Dispatch<SetStateAction<Steps>>;
}

interface StatesMap {
  aboutYou: {
    s: AboutYou | undefined;
    f: Dispatch<SetStateAction<AboutYou | undefined>>;
  };
  paymentDetails: {
    s: PaymentDetails | undefined;
    f: Dispatch<SetStateAction<PaymentDetails | undefined>>;
  };
  accommodation: {
    s: Accommodation | undefined;
    f: Dispatch<SetStateAction<Accommodation | undefined>>;
  };
}

export const KeeperProvider: React.FC<KeeperProvider> = ({
  children,
  activeTab,
  setActiveTab,
}) => {
  const locale = "ar";
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [targetService, setTargetService] = useState<PetServiceData>();

  const params = useSearchParams();
  const tab = params?.get("tab");

  //STEPS
  const [aboutYou, setAboutYou] = useState<AboutYou>();
  const [services, setServices] = useState<PetServiceData[]>();
  const [schedules, setSchedules] = useState<Schedule>();
  const [accommodation, setAccommodation] = useState<Accommodation>();
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>();

  useEffect(() => {
    if (tab) {
      setActiveTab(parseInt(tab) as Steps);
      const url = new URL(window.location.href);
      url.searchParams.delete("tab");
      window.history.replaceState({}, document.title, url.toString());
    }
  }, []);

  const refreshStates = () => {
    setAboutYou(undefined);
    setServices(undefined);
    setSchedules(undefined);
    setAccommodation(undefined);
    setPaymentDetails(undefined);
  };

  const OBJECT_STATES_MAP = {
    aboutYou: {
      s: aboutYou,
      f: setAboutYou,
    },
    paymentDetails: {
      s: paymentDetails,
      f: setPaymentDetails,
    },
    accommodation: {
      s: accommodation,
      f: setAccommodation,
    },
  };

  const handleChange = <K extends keyof typeof OBJECT_STATES_MAP>(
    state: K,
    updates: Partial<(typeof OBJECT_STATES_MAP)[K]["s"]>
  ) => {
    OBJECT_STATES_MAP[state].f({
      ...OBJECT_STATES_MAP[state].s,
      ...updates,
    } as any);
  };

  const getIdOfImage = (index: number, keeperPhotos: KeeperPhoto[]) => {
    return keeperPhotos[index].id === "update" ? null : keeperPhotos[index].id;
  };

  const submitAboutYou = async () => {
    const imagePromise = uploadFileToServer(aboutYou?.image);
    const keeperPhotosPromises =
      aboutYou?.keeperPhotos.map((kp) => {
        return uploadFileToServer(kp.image);
      }) || [];
    const [imageUrl, ...keeperPhotos] = await Promise.all([
      imagePromise,
      ...keeperPhotosPromises,
    ]);

    const data = {
      ...aboutYou,
      lat: aboutYou && +aboutYou?.lat,
      lng: aboutYou && +aboutYou?.lng,
      dni: aboutYou?.dni?.toString(),
      image: imageUrl,
      keeperPhotos: keeperPhotos.map((url, index) => ({
        id: getIdOfImage(index, aboutYou?.keeperPhotos || []),
        image: url,
      })),
    };

    delete data?.countryCode;
    delete data?.province;
    delete data?.locality;

    return data;
  };

  const submitServices = async () => {
    return {
      services: services?.map((s) => ({
        ...s,
        price: parseInt(s.price),
      })),
    };
  };

  const submitSchedules = async () => {
    if (!schedules) return { schedules: [] };

    const formattedSchedules = Object.keys(schedules).flatMap(
      (petServiceId) => {
        const scheduleForKey: ScheduleTime[] = schedules[petServiceId];
        return scheduleForKey.map((schedule) => {
          return {
            schedules:
              schedule.time.length > 0
                ? schedule.time
                    .filter((timeSlot) => timeSlot.every((time) => time))
                    .map((timeSlot) =>
                      timeSlot.map((time) => (time ? `${time}:00` : "00:00:00"))
                    )
                : [],
            petServiceId,
            dayOfWeek: schedule.day,
          };
        });
      }
    );

    return { schedules: formattedSchedules };
  };

  const submitAccommodation = async () => {
    const keeperPhotosPromises =
      accommodation?.accommodationPhotos.map((kp) => {
        return uploadFileToServer(kp.image);
      }) || [];
    const [...keeperPhotos] = await Promise.all([...keeperPhotosPromises]);
    return {
      ...accommodation,
      accommodationPhotos: keeperPhotos.map((url, index) => ({
        id: getIdOfImage(index, accommodation?.accommodationPhotos || []),
        image: url,
      })),
    };
  };

  const submitPaymentDetails = async () => {
    const frontDniImagePromise = uploadFileToServer(
      paymentDetails?.frontDniImage
    );
    const backDniImagePromise = uploadFileToServer(
      paymentDetails?.backDniImage
    );

    const [frontDniImage, backDniImage] = await Promise.all([
      frontDniImagePromise,
      backDniImagePromise,
    ]);
    return {
      ...paymentDetails,
      frontDniImage,
      backDniImage,
    };
  };

  const handleSubmit = async (
    endpoint: KEEPER_STEPS,
    f: () => Promise<any>
  ) => {
    try {
      openLoadingToast(setLoading);
      const data = await f();
      const res = await api.post(`/keeper-register/${endpoint}`, data);
    } catch (error: any) {
      console.error("handleSubmit", error);
      throw new Error(error.response.data.message);
    } finally {
      closeLoadingToast(setLoading);
    }
  };

  const SAVE_FUNC_MAP = {
    0: () => handleSubmit("about-you", submitAboutYou),
    1: () => handleSubmit("services", submitServices),
    2: () => handleSubmit("schedules", submitSchedules),
    3: () => handleSubmit("accommodation", submitAccommodation),
    4: () => handleSubmit("payment-details", submitPaymentDetails),
  };

  const handleNextStep = async (onlySave: boolean = false) => {
    try {
      await SAVE_FUNC_MAP[activeTab as keyof typeof SAVE_FUNC_MAP]();
      if (onlySave) return;
      const nextStep =
        (activeTab === 2 &&
          !!services?.find(
            (s: PetServiceData) =>
              s.petServiceId === SERVICES["alojamiento"] ||
              s.petServiceId === SERVICES["guarderia-de-dia"]
          )) ||
        activeTab !== 2
          ? (Math.min(activeTab + 1, 5) as Steps)
          : 4;
      setDisabled(false);
      setActiveTab(nextStep);
      setLoading(true);
      scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error: any) {
      setActiveTab(0);
      console.error(error);
      toast.error(error.message);
    }
  };

  const handleUpdateService = (type: keyof typeof SERVICES) => {
    const foundService = services?.find(
      (service) => service.petServiceId === SERVICES[type]
    );
    if (!foundService) {
      setServices([
        ...(services || []),
        {
          petServiceId: SERVICES[type],
          maxPetSize: "",
          price: minTarifasCuidadores(locale)[SERVICES[type]],
          distanceToTravel: 0,
          quantityPets: 0,
          petTypes: [],
        },
      ]);
    } else {
      setServices(
        services?.filter((service) => service.petServiceId !== SERVICES[type])
      );
    }
  };

  const handleUpdateServiceTarifa = (
    type: ServicesNames,
    key: string,
    value: any
  ) => {
    const updatedServices = services?.map((service) =>
      service.petServiceId === SERVICES[type]
        ? { ...service, [key]: value }
        : service
    );

    setServices(updatedServices);
  };

  return (
    <KeeperContext.Provider
      value={{
        activeTab,
        setActiveTab,
        handleNextStep,
        schedules,
        setSchedules,
        handleChange,
        aboutYou,
        services,
        handleUpdateService,
        handleUpdateServiceTarifa,
        setServices,
        targetService,
        setTargetService,
        paymentDetails,
        accommodation,
        loading,
        setLoading,
        disabled,
        setDisabled,
        refreshStates,
        saveDisabled,
        setSaveDisabled,
      }}
    >
      {children}
    </KeeperContext.Provider>
  );
};

export const useKeeper = (): KeeperContextType => {
  const context = useContext(KeeperContext);
  if (context === undefined) {
    throw new Error("useKeeper must be used within a KeeperProvider");
  }
  return context;
};
