import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { Chat, Message } from "@/types/chat.types";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import io, { Socket } from "socket.io-client";

export const useSocketConnection = (
  currentChat: Chat | undefined,
  authenticated: boolean,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
) => {
  // Global States
  const { userData } = useContext(AuthContext);

  const [connected, setConnected] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);

  const [online, setOnline] = useState<boolean>(false);
  const [isWriting, setIsWriting] = useState<boolean>(false);
  const [lastSeenAt, setLastSeenAt] = useState<Date>(new Date());

  const [groupCount, setGroupCount] = useState<number>(1);
  const [noMoreMessages, setNoMoreMessages] = useState(false);
  const [newMessage, setNewMessage] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  useEffect(() => {
    if (!currentChat || !authenticated) return;
    const newSocket = io(
      (process.env.NEXT_PUBLIC_AWS_API_URL || "").replace("v2/api", ""),
      {
        query: { orderId: currentChat.orderId },
        autoConnect: true,
        withCredentials: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      }
    );

    newSocket.on("connect", () => {
      setConnected(() => true);
      newSocket.on("newMessage", handleNewMessage);
      newSocket.on("chatCreated", handleChatCreated);
      newSocket.on("userLeaved", handleUserLeaved);
      newSocket.on("updatedMessages", handleUpdatedMessages);
      newSocket.on("isWriting", handleIsWriting);
      newSocket.on("error", handleError);
      setSocket(newSocket);
    });

    return () => {
      if (newSocket) {
        newSocket.disconnect();
        setConnected(false);
      }
    };
  }, [currentChat]);

  useEffect(() => {
    if (!authenticated && socket) {
      socket.disconnect();
      setSocket(null);
    }
  }, [authenticated]);

  const handleNewMessage = (newMessage: Message) => {
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    if (newMessage.senderId !== userData?.id) {
      setNewMessage(() => true);
    }
  };

  const handleChatCreated = (chat: { chatId: string; userId: string }) => {
    if (chat.userId !== userData?.id) {
      setOnline(chat.userId !== userData?.id);
    }
    setLoading(false);
  };

  const handleUserLeaved = (info: { userId: string; lastSeenAt: string }) => {
    setOnline(info.userId === userData?.id);
    setLastSeenAt(new Date(info.lastSeenAt));
  };

  const handleUpdatedMessages = (updatedMessages: Message[]) => {
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        updatedMessages.some((updatedMsg) => updatedMsg.id === msg.id)
          ? { ...msg, status: "read" }
          : msg
      )
    );
  };

  const handleIsWriting = (info: { isWriting: boolean; userId: string }) => {
    if (info.userId !== userData?.id) {
      setIsWriting(info.isWriting);
    }
  };

  const handleError = (error: string) => {
    console.error("Socket error:", error);
    toast.error(error);
  };

  const handleLeaveChat = () => {
    if (currentChat) {
      setOnline(false);
      setMessages([]);
      setGroupCount(1);
      setNoMoreMessages(false);
      socket?.emit("leaveChat", { chatId: currentChat.id });
    }
  };

  // Messages

  const updateMessagesToRead = () => {
    if (!socket || !currentChat) return;
    console.log("Updating messages to read");
    socket.emit("updateMessagesToRead", { chatId: currentChat.id });
    setNewMessage(() => false);
  };

  useEffect(() => {
    if (currentChat) {
      updateMessagesToRead();
    }
  }, [currentChat, newMessage, socket]);

  useEffect(() => {
    if (currentChat) {
      getOldMessages(currentChat.id);
    }
  }, [groupCount, currentChat]);

  const getOldMessages = async (chatId: string) => {
    try {
      setLoadingMessages(messages.length > 0);
      const { data } = await api.get(
        `/chats/${chatId}/messages?groupCount=${groupCount}`
      );
      if (data.resource.length === 0) {
        setNoMoreMessages(true);
      }
      setMessages([...data.resource, ...messages]);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoadingMessages(false);
    }
  };

  const getMoreMessages = () => {
    if (!noMoreMessages) {
      setGroupCount((prev) => prev + 1);
    }
  };

  return {
    connected,
    socket,
    handleLeaveChat,
    info: {
      online,
      isWriting,
      lastSeenAt,
      groupCount,
      noMoreMessages,
      newMessage,
      messages,
      loadingMessages,
    },
    getMoreMessages,
  };
};
