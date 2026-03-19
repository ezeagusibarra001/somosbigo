import { useUI } from "@/context/UIContext";
import { useEffect } from "react";

export const useHideMenu = () => {
  const { setHideMenu } = useUI();
  useEffect(() => {
    setHideMenu(true);
    return () => {
      setHideMenu(false);
    };
  }, []);
};
