import { AuthContext } from "@/context/AuthContext";
import { Chat } from "@/types/chat.types";
import { getRandomColor } from "@/utils/app/colors";
import React, { useContext } from "react";

interface ChatAvatar {
  chat: Chat;
}

export default function ChatAvatar({ chat }: ChatAvatar) {
  const { userData } = useContext(AuthContext);
  const isClient = userData?.id === chat.clientId;

  return (
    <div className="relative w-12 h-12">
      <img
        src={
          isClient
            ? chat.keeper.image
            : chat.client?.photoUrl || "/img/bigo-avatar.png"
        }
        alt={`${chat.clientId} ${chat.keeperId} avatar`}
        className="w-12 h-12 rounded-full object-cover"
        style={{
          backgroundColor: getRandomColor(),
        }}
        onError={(e) => {
          e.currentTarget.src = "/img/bigo-avatar.png";
        }}
      />
      <div
        className={`absolute top-0 left-0 ${
          isClient ? "bg-primary-300" : "bg-supporting-4"
        } text-white text-[8px] font-semibold rounded-full px-1 py-0.5 shadow-sm -translate-x-1/4 -translate-y-2/3`}
      >
        {isClient ? "Cuidador" : "Cliente"}
      </div>
    </div>
  );
}
