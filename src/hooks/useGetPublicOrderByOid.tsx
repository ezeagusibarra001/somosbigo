import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { PublicOrderDetail } from "@/types/publicOrders.types";
import { LocationObject } from "@/types/global.types";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useGetPublicOrderByOid = (
  oid: string,
  location: LocationObject | null
) => {
  const queryParams = new URLSearchParams();
  if (location) {
    queryParams.append("lat", location.location.lat.toString());
    queryParams.append("lng", location.location.lng.toString());
  }

  const { data, error, isLoading } = useSWR<KeeperResponse>(
    `/publications/${oid}?${queryParams.toString()}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    order: data?.data.resource as PublicOrderDetail,
    isLoading,
    isError: error,
  };
};
