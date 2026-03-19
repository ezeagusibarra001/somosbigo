import { api } from "@/config/axios.config";
import { LocationObject } from "@/types/global.types";
import React, { createContext, useContext, ReactNode, useState } from "react";
import toast from "react-hot-toast";

interface SimpleOrderContextType {
  loadingOrders: Set<string>;
  handleApply: (
    oid: string,
    isApplication: boolean,
    refreshOrders: () => void
  ) => void;
  location: LocationObject | null;
  setLocation: React.Dispatch<React.SetStateAction<LocationObject | null>>;
}

const SimpleOrderContext = createContext<SimpleOrderContextType | undefined>(
  undefined
);

export const SimpleOrderProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [loadingOrders, setLoadingOrders] = useState<Set<string>>(new Set());
  const [location, setLocation] = useState<LocationObject | null>(null);
  const handleApply = async (
    oid: string,
    isApplication: boolean,
    refreshOrders: () => void
  ) => {
    setLoadingOrders((prev) => new Set(prev).add(oid));
    try {
      const res = await api.post("/orders/application", {
        application: isApplication,
        publicationId: oid,
      });
      console.log(res);
      refreshOrders();
      toast.success(
        isApplication
          ? "¡Has aplicado correctamente a esta publicación!"
          : "¡Has cancelado tu aplicación correctamente!"
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingOrders((prev) => {
        const updated = new Set(prev);
        updated.delete(oid);
        return updated;
      });
    }
  };
  return (
    <SimpleOrderContext.Provider
      value={{ loadingOrders, handleApply, location, setLocation }}
    >
      {children}
    </SimpleOrderContext.Provider>
  );
};

export const useSimpleOrders = (): SimpleOrderContextType => {
  const context = useContext(SimpleOrderContext);
  if (context === undefined) {
    throw new Error(
      "useSimpleOrders must be used within a SimpleOrderProvider"
    );
  }
  return context;
};
