import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { KEEPER_STEPS } from "@/types/keeper.types";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useKeeperRegister = (step: KEEPER_STEPS) => {
  const { data, error, isLoading } = useSWR<KeeperResponse>(
    `/keeper-register/${step}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    data: data?.data,
    isLoading,
    isError: error,
  };
};
