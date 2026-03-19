import React, { useMemo } from "react";
import {
  ArrowLeftIcon,
  PhoneIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import { Chat } from "@/types/chat.types";
import { useChats } from "../../context/ChatsContext";
import Avatar from "@/app/components/Avatar";
import { classNames } from "@/utils/app/className";
import { timeSince } from "@/utils/app/dates";
import Button from "@/app/components/Button";

interface ChatHeader {
  chat: Chat;
  onBack: () => void;
  onHeaderClick: () => void;
}

export default function ChatHeader({
  onHeaderClick,
  onBack,
  chat,
}: ChatHeader) {
  const { currentChat, isClient, info } = useChats();

  const avatarImage = useMemo(() => {
    return isClient ? currentChat?.keeper?.image : currentChat?.client.photoUrl;
  }, [currentChat, isClient]);

  const name = useMemo(() => {
    if (isClient) {
      return `${currentChat?.keeper?.user?.firstName} ${currentChat?.keeper?.user?.lastName}`;
    }
    const firstName = currentChat?.client?.firstName;
    const lastName = currentChat?.client?.lastName;
    return firstName || lastName
      ? `${firstName || ""} ${lastName || ""}`.trim()
      : currentChat?.client?.email || "";
  }, [currentChat, isClient]);

  return (
    <div className="flex items-center gap-4 px-4 pt-8 pb-2 bg-gray-50">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}
      >
        <ArrowLeftIcon className="w-6 h-6" />
      </button>

      <div className="w-10 h-10 relative">
        <Avatar image={avatarImage} />
        <div
          className={classNames(
            info.online ? "bg-supporting-4" : "bg-gray-400",
            "absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white"
          )}
        ></div>
      </div>
      <div className="flex-1">
        <h2 className="font-semibold truncate">
          {name.slice(0, 15) + (name.length > 15 ? "..." : "")}
        </h2>
        <p className="text-xs text-gray-500 font-light">
          {info.online
            ? info.isWriting
              ? "Escribiendo..."
              : "En línea"
            : ` Última vez visto hace ${timeSince(info.lastSeenAt)}`}
        </p>
      </div>
      <div>
        <Button text="Ver detalle" size="mini" onClick={onHeaderClick} />
      </div>
    </div>
  );
}
