import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";

type KeeperResponse = AxiosResponse<{ resource: any }>;

interface KeeperDaysOff {
  date: string;
  id: string;
}

export const useGetKeeperDaysOff = () => {
  const { data, error, isLoading } = useSWR<KeeperResponse>(
    `/keepers/days-off`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    data: (data?.data.resource || []) as KeeperDaysOff[],
    isLoading,
    isError: error,
  };
};
