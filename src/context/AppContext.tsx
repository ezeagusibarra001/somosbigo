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
import { AuthContext } from "./AuthContext";
import { api } from "@/config/axios.config";
import { SearchForm } from "@/types/services.types";
import { Cat, Dog } from "@/types/global.types";
import { defaultCat, defaultDog } from "@/constants/Pets";
import { Keeper } from "@/types/keeper.types";
import { Locale } from "@/constants/Global";

type AppContextType = {
  refreshCuidadores: (params: any) => void;
  cuidadores: Keeper[] | null;
  setCuidadores: Dispatch<SetStateAction<Keeper[] | null>>;
  cuidador?: Keeper;
  form: SearchForm;
  setForm: Dispatch<SetStateAction<SearchForm>>;
  selectedKeeper: Keeper | null;
  setSelectedKeeper: Dispatch<SetStateAction<Keeper | null>>;
  dogs: Dog[];
  setDogs: Dispatch<SetStateAction<Dog[]>>;
  cats: Cat[];
  setCats: Dispatch<SetStateAction<Cat[]>>;
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  totalPages: number;
  locale: Locale;
  loadingKeepers: boolean;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

type AppContextProviderProps = {
  children: ReactNode;
  locale: Locale;
};

export const AppContextProvider: React.FC<AppContextProviderProps> = ({
  children,
  locale,
}) => {
  const { userData } = useContext(AuthContext);
  const [cuidadores, setCuidadores] = useState<Keeper[] | null>(null);
  const [cuidador, setCuidador] = useState<Keeper>();

  const [selectedKeeper, setSelectedKeeper] = useState<Keeper | null>(null);
  const [form, setForm] = useState<SearchForm>({
    address: null,
    selectedDays: [],
    checkin: "",
    checkout: "",
    howMany: "1",
  });
  const [dogs, setDogs] = useState<Dog[]>([defaultDog]);
  const [cats, setCats] = useState<Cat[]>([defaultCat]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagesLimit, setPagesLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(10);
  const [loadingKeepers, setLoadingKeepers] = useState(false);
  const getCuidador = async () => {
    try {
      const { data } = await api.get("/keepers/current");
      setCuidador(data.resource);
    } catch (error) {
      console.error(error);
    }
  };

  const refreshCuidadores = async (params: unknown) => {
    try {
      setLoadingKeepers(true);
      setCuidadores(null);
      const { data } = await api.post(
        `/keepers?page=${currentPage}&limit=${pagesLimit}`,
        params
      );
      setTotalPages(Math.ceil(data.resource.count / pagesLimit));
      setCuidadores(data.resource.rows);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingKeepers(false);
    }
  };

  useEffect(() => {
    if (!!userData) getCuidador();
  }, [userData]);

  const contextValue: AppContextType = {
    refreshCuidadores,
    cuidadores,
    cuidador,
    form,
    setForm,
    selectedKeeper,
    setSelectedKeeper,
    dogs,
    setDogs,
    cats,
    setCats,
    currentPage,
    setCurrentPage,
    setCuidadores,
    totalPages,
    locale,
    loadingKeepers,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used within a AppContextProvider");
  }

  return context;
};
