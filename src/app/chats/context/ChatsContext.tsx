import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { Chat, ChatFilter, File, Message } from "@/types/chat.types";
import React, {
  createContext,
  useContext,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { useSocketConnection } from "../hooks/useSocketConnection";
import { Socket } from "socket.io-client";
import { OrderStatus } from "@/types/orders.types";

interface InfoSocket {
  online: boolean;
  isWriting: boolean;
  lastSeenAt: Date;
  groupCount: number;
  noMoreMessages: boolean;
  newMessage: boolean;
  messages: Message[];
  loadingMessages: boolean;
}

interface ChatsContextType {
  chats: Chat[];
  loading: boolean;
  getMoreChats: () => void;
  activeTab: ChatFilter;
  setActiveTab: (tab: ChatFilter) => void;
  search?: string;
  setSearch: (search: string) => void;
  initChats: (searchValue?: string) => void;
  currentPage: number;
  currentChat?: Chat;
  setCurrentChat: React.Dispatch<React.SetStateAction<Chat | undefined>>;
  connected: boolean;
  createChat: () => void;
  handleLeaveChat: () => void;
  isClient: boolean;
  info: InfoSocket;
  getMoreMessages: () => void;
  sendMessage: (
    message: string,
    chatId: string,
    files?: File[],
    isWhatsapp?: boolean
  ) => void;
  socket: Socket | null;
  handleEnterChat: (chat: Chat) => void;
  updateOrder: (
    orderId: string,
    status: OrderStatus,
    reason?: string,
    executeBy?: "user" | "keeper"
  ) => Promise<void>;
}

const ChatsContext = createContext<ChatsContextType | undefined>(undefined);

export const ChatsProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Global States
  const [currentChat, setCurrentChat] = useState<Chat | undefined>();
  const { authenticated, userData } = useContext(AuthContext);
  const isClient = userData?.id === currentChat?.clientId;
  const [loading, setLoading] = useState(false);

  // Constants
  const PAGE_SIZE = 10;

  // Socket
  const { connected, socket, handleLeaveChat, info, getMoreMessages } =
    useSocketConnection(currentChat, authenticated, setLoading);

  // Estado para cada pestaña
  const [pagesByTab, setPagesByTab] = useState<Record<ChatFilter, number>>({
    all: 1,
    unread: 1,
    clients: 1,
    keepers: 1,
  });

  const [totalPagesByTab, setTotalPagesByTab] = useState<
    Record<ChatFilter, number>
  >({
    all: 10,
    unread: 10,
    clients: 10,
    keepers: 10,
  });

  const [chats, setChats] = useState<Chat[]>([]);
  const [activeTab, setActiveTab] = useState<ChatFilter>("all");
  const [search, setSearch] = useState<string | undefined>();

  const handleEnterChat = (chat: Chat) => {
    if (!currentChat || chat.id !== currentChat?.id) {
      handleLeaveChat();
      setCurrentChat(chat);
    }
  };

  // Get chats of the user by page and limit
  const getChats = async (
    page: number,
    searchValue?: string
  ): Promise<Chat[] | null> => {
    try {
      setLoading(true);

      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: PAGE_SIZE.toString(),
      });

      if (activeTab !== "all") {
        queryParams.append(activeTab, "true");
      }

      if (searchValue) {
        queryParams.append("keyword", searchValue);
      }

      const { data } = await api.get(`/chats?${queryParams.toString()}`);
      const total = Math.ceil(data.resource.count / PAGE_SIZE);

      // Actualizar totalPages solo para la pestaña activa
      setTotalPagesByTab((prev) => ({
        ...prev,
        [activeTab]: total,
      }));

      return data.resource.rows;
    } catch (error) {
      console.error(error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getMoreChats = async () => {
    const currentPage = pagesByTab[activeTab]; // Página actual de la pestaña activa
    const totalPages = totalPagesByTab[activeTab]; // Total de páginas de la pestaña activa

    if (loading || currentPage >= totalPages) return; // Evita múltiples llamadas o sobrepasar las páginas

    const nextPage = currentPage + 1;

    const newChats = await getChats(nextPage, search);
    if (newChats) {
      setChats((prevChats) => [...prevChats, ...newChats]); // Agregar nuevos chats
      setPagesByTab((prev) => ({
        ...prev,
        [activeTab]: nextPage, // Actualiza la página de la pestaña activa
      }));
    }
  };

  const initChats = async (searchValue?: string) => {
    setChats([]); // Limpia los chats actuales
    // Reinicia la página actual para todas las pestañas
    setPagesByTab({
      all: 1,
      unread: 1,
      clients: 1,
      keepers: 1,
    });

    const initialChats = await getChats(1, searchValue); // Obtiene la primera página
    if (initialChats) {
      setChats(initialChats);
    }
  };

  const createChat = async () => {
    setLoading(true);
    if (currentChat) {
      socket?.emit("createChat", { chatId: currentChat.id });
    }
  };

  const sendMessage = (
    message: string,
    chatId: string,
    files?: File[],
    isWhatsapp?: boolean
  ) => {
    if (!socket) return;
    socket.emit("sendMessage", { chatId, content: message, files, isWhatsapp });
  };

  const updateOrder = async (
    orderId: string,
    status: OrderStatus,
    reason?: string,
    executeBy?: "user" | "keeper"
  ) => {
    try {
      setLoading(true);
      await api.put(`/orders/${orderId}`, {
        status,
        reason,
        executeBy,
      });
      await initChats();
      setCurrentChat(undefined);
    } catch (error) {
      console.error("Error updating order:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initChats();
  }, [activeTab]);

  return (
    <ChatsContext.Provider
      value={{
        chats,
        loading,
        getMoreChats,
        activeTab,
        setActiveTab,
        search,
        setSearch,
        initChats,
        currentPage: pagesByTab[activeTab],
        setCurrentChat,
        currentChat,
        connected,
        createChat,
        handleLeaveChat,
        isClient,
        info,
        getMoreMessages,
        sendMessage,
        socket,
        handleEnterChat,
        updateOrder,
      }}
    >
      {children}
    </ChatsContext.Provider>
  );
};

export const useChats = (): ChatsContextType => {
  const context = useContext(ChatsContext);
  if (!context) {
    throw new Error("useChats must be used within a ChatsProvider");
  }
  return context;
};
