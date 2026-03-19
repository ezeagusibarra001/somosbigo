"use client";

import Input from "@/app/components/Input";
import { Chat, ChatFilter } from "@/types/chat.types";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useContext, useEffect, useRef, useState } from "react";
import ChatAvatar from "./chat-list/ChatAvatar";
import ChatInfo from "./chat-list/ChatInfo";
import { useChats } from "../context/ChatsContext";
import toast from "react-hot-toast";
import { AuthContext } from "@/context/AuthContext";

interface ChatListProps {
  onChatSelect: (chat: Chat) => void;
}

const filterOptions: {
  label: string;
  value: ChatFilter;
}[] = [
  { label: "Todos", value: "all" },
  { label: "No leidos", value: "unread" },
  { label: "Clientes", value: "clients" },
  { label: "Cuidadores", value: "keepers" },
];

export function ChatList({ onChatSelect }: ChatListProps) {
  const { userData } = useContext(AuthContext);
  const isKeeper = !!userData?.keeper;

  const { loading, chats, getMoreChats, activeTab, setActiveTab, setSearch } =
    useChats();
  const [isFetching, setIsFetching] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Simula la carga de más chats
  const fetchMoreChats = async () => {
    try {
      setIsFetching(true);
      await getMoreChats();
      setIsFetching(false);
    } catch (error) {
      console.error(error);
    }
  };

  // Manejador del cambio en el input con debounce
  const handleSearchChange = (value: string) => {
    setSearch(value);
    // Reinicia el temporizador de debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Configura un nuevo temporizador
    debounceRef.current = setTimeout(() => {
      // initChats(value);
    }, 800);
  };

  // Detecta si se hace scroll cerca del final
  const handleScroll = () => {
    const threshold = 100;
    if (!chatContainerRef.current || isFetching) return;

    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;

    if (!isFetching && scrollHeight - scrollTop - threshold <= clientHeight) {
      fetchMoreChats();
    }
  };

  useEffect(() => {
    const chatContainer = chatContainerRef.current;

    if (chatContainer) {
      chatContainer.addEventListener("scroll", handleScroll);
      return () => chatContainer.removeEventListener("scroll", handleScroll);
    }
  }, [isFetching, activeTab]);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* iOS-style header */}
      <div className="flex justify-between items-center px-4 pt-8 pb-2">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold">Chats</h1>
        </div>
      </div>

      {/* Search bar */}
      {/* <div className="px-4 py-2">
        <Input
          onChange={(e) => handleSearchChange(e.target.value)}
          value={search}
          placeholder="Buscar chats por nombre de cuidador, cliente o número de orden"
          prefixIcon={<MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />}
        />
      </div> */}

      {/* Filter tabs */}
      <div className="flex gap-2 px-4 py-2 overflow-x-auto hide-scrollbar">
        {filterOptions
          .filter((tab) => isKeeper || (!isKeeper && tab.value !== "clients"))
          .map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                chatContainerRef.current?.scrollTo({ top: 0 });
                setActiveTab(tab.value);
              }}
              className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap
              ${
                activeTab === tab.value
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
      </div>

      {/* Chat list */}
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto">
        {chats.map((chat: Chat, i) => (
          <button
            disabled={chat.isDisabled}
            key={`${chat.id} ${i}`}
            onClick={() => onChatSelect(chat)}
            className="w-full flex items-center gap-3 p-4 border-b border-background-stroke hover:bg-gray-50 disabled:bg-background-stroke"
          >
            <ChatAvatar chat={chat} />
            <ChatInfo chat={chat} />
          </button>
        ))}

        {/* Loading more chats */}
        {isFetching && (
          <div className="px-4 py-3 flex justify-center items-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
            <span className="ml-3 text-sm text-gray-500">
              Cargando más chats...
            </span>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="px-4 py-3">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 mb-4 animate-pulse"
              >
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {chats.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center h-full px-4 text-center">
            <h2 className="text-2xl font-bold text-grey-500">No hay chats</h2>
            <p className="text-grey-400">
              Cuando recibas mensajes, aparecerán aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
