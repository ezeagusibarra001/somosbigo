import { api } from "@/config/axios.config";
import useSWR from "swr";
import { AxiosResponse } from "axios";
import { Chat } from "@/types/chat.types";

type KeeperResponse = AxiosResponse<{ resource: any }>;

export const useGetCurrentChat = (chatId: string | null) => {
  if (!chatId)
    return { chat: null, isLoading: false, isError: false, mutate: () => {} };

  const { data, error, isLoading, mutate } = useSWR<KeeperResponse>(
    `/chats/${chatId}`,
    api,
    { revalidateOnFocus: false, revalidateOnMount: true }
  );

  return {
    chat: data?.data.resource as Chat,
    isLoading: isLoading,
    isError: error,
    mutate,
  };
};
