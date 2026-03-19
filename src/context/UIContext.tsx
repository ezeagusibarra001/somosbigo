import { useJsApiLoader } from "@react-google-maps/api";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

type UIContextType = {
  actualIndexSlider: number;
  setActualIndexSlider: Dispatch<SetStateAction<number>>;
  hideMenu: boolean;
  setHideMenu: Dispatch<SetStateAction<boolean>>;
  isLoaded: boolean;
};

const UIContext = createContext<UIContextType | undefined>(undefined);

type UIContextProviderProps = {
  children: ReactNode;
};

export const UIContextProvider: React.FC<UIContextProviderProps> = ({
  children,
}) => {
  const [actualIndexSlider, setActualIndexSlider] = useState(0);
  const [hideMenu, setHideMenu] = useState(false);

  const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  // const { isLoaded } = useJsApiLoader({
  //   id: "google-map-script",
  //   googleMapsApiKey: API_KEY || "",
  // });

  const isLoaded = false;

  const contextValue: UIContextType = {
    actualIndexSlider,
    setActualIndexSlider,
    hideMenu,
    setHideMenu,
    isLoaded,
  };

  return (
    <UIContext.Provider value={contextValue}>{children}</UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);

  if (!context) {
    throw new Error("useUIContext must be used within a UIContextProvider");
  }

  return context;
};
