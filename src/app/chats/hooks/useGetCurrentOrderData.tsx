import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { OrderDetail } from "@/types/orderDetail.type";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useGetCurrentOrderData = (orderId: string, kid: string) => {
  const { data, error, isLoading, mutate } = useSWR<KeeperResponse>(
    `/orders/${orderId}/details?keeperId=${kid}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    order: data?.data.resource as OrderDetail,
    isLoading: isLoading,
    isError: error,
    refreshOrders: mutate,
  };
};
