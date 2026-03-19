import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { PublicOrder } from "@/types/publicOrders.types";
import { useState } from "react";
import { LocationObject } from "@/types/global.types";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useGetPublicOrders = (location: LocationObject | null) => {
  const [currentPage, setCurrentPage] = useState(1);

  const queryParams = location
    ? new URLSearchParams({
        limit: "10",
        page: currentPage.toString(),
        country: "ar",
        lat: location.location.lat.toString(),
        lng: location.location.lng.toString(),
      })
    : null;

  const { data, error, isLoading, mutate } = useSWR<KeeperResponse>(
    queryParams ? `/orders/public?${queryParams.toString()}` : null,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    orders: data?.data.resource || { count: 0, rows: [] },
    isLoading: Boolean(queryParams) && isLoading,
    isError: error,
    totalPages: queryParams
      ? Math.max(1, Math.ceil((data?.data.resource?.count || 0) / 10))
      : 1,
    currentPage,
    setCurrentPage,
    refreshOrders: mutate,
  };
};
