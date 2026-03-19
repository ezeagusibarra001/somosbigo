"use client";

import { Chat, Message } from "@/types/chat.types";
import { useEffect, useState } from "react";
import { ChatInfo } from "./components/ChatInfo";
import { ChatList } from "./components/ChatList";
import { ChatView } from "./components/ChatView";
import { useChats } from "./context/ChatsContext";
import { useSearchParams } from "next/navigation";
import { useGetCurrentChat } from "./hooks/useGetCurrentChat";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { chat, isLoading } = useGetCurrentChat(chatId);
  const { setCurrentChat, currentChat, handleEnterChat } = useChats();
  const [showInfo, setShowInfo] = useState(false);
  const [view, setView] = useState<"list" | "chat" | "info">("list");

  const handleChatSelect = (chat: Chat) => {
    handleEnterChat(chat);
    setView("chat");
  };

  const handleBack = () => {
    if (view === "info") {
      setView("chat");
    } else {
      setCurrentChat(undefined);
      setView("list");
    }
  };

  useEffect(() => {
    if (!!chat && !isLoading) {
      handleChatSelect(chat);
    }
  }, [chat]);

  return (
    <div className="h-[calc(100svh-6rem)]">
      {/* Mobile view */}
      <div className="md:hidden h-full">
        {view === "list" && <ChatList onChatSelect={handleChatSelect} />}
        {view === "chat" && currentChat && (
          <ChatView
            chat={currentChat}
            onBack={handleBack}
            onHeaderClick={() => setView("info")}
          />
        )}
        {view === "info" && currentChat && (
          <ChatInfo chat={currentChat} onBack={handleBack} />
        )}
      </div>

      {/* Desktop view */}
      <div className="hidden md:flex h-full">
        <div className="w-80 border-r">
          <ChatList onChatSelect={handleChatSelect} />
        </div>
        {currentChat ? (
          <>
            <div className="flex-1">
              <ChatView
                chat={currentChat}
                onBack={() => setCurrentChat(undefined)}
                onHeaderClick={() => setShowInfo(!showInfo)}
              />
            </div>
            {showInfo && (
              <div className="min-w-80 max-w-96 border-l px-4">
                <ChatInfo
                  chat={currentChat}
                  onBack={() => setShowInfo(false)}
                />
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            {isLoading ? (
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-500"></div>
            ) : (
              <p className="text-gray-500">Selecciona un chat para comenzar</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
