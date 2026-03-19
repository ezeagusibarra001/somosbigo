import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { Keeper, Transaction } from "@/types/keeper.types";
import { useState } from "react";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useGetKeeperData = () => {
  const { data, error, isLoading, mutate } = useSWR<KeeperResponse>(
    "/keepers/current",
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    keeper: data?.data.resource as Keeper,
    isLoading,
    isError: error,
    refreshKeeper: mutate,
  };
};

export const useGetKeeperTransactions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const queryParams = new URLSearchParams({
    limit: "5",
    page: currentPage.toString(),
  });
  const { data, error, isLoading, mutate } = useSWR<KeeperResponse>(
    `/transactions?${queryParams.toString()}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    transactions: data?.data.resource as {
      count: number;
      rows: Transaction[];
    },
    isLoadingTransactions: isLoading,
    isError: error,
    currentPage,
    setCurrentPage,
    totalPages: Math.max(1, Math.ceil(data?.data.resource.count / 5)),
    refreshTransactions: mutate,
  };
};
