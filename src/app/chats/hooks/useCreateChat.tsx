import { Chat } from "@/types/chat.types";
import { useEffect, useState } from "react";
import { useChats } from "../context/ChatsContext";

export const useCreateChat = () => {
  const { currentChat, connected, createChat, handleLeaveChat } = useChats();
  useEffect(() => {
    if (connected && currentChat) {
      createChat();
      return () => {
        handleLeaveChat();
      };
    }
  }, [connected, currentChat]);
};
