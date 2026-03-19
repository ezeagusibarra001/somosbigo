"use client";

import Input from "@/app/components/Input";
import { Chat, Message } from "@/types/chat.types";
import {
  ArrowLeftIcon,
  PaperAirplaneIcon,
  PaperClipIcon,
  PhoneIcon,
  TrashIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import { useContext, useRef, useState } from "react";
import { useChats } from "../context/ChatsContext";
import { useCreateChat } from "../hooks/useCreateChat";
import ChatHeader from "./chat-view/ChatHeader";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { classNames } from "@/utils/app/className";
import { AuthContext } from "@/context/AuthContext";
import { File as BigoFile } from "@/types/chat.types";
import { uploadFileToServer } from "@/utils/app/images";
import FloatingAssistant from "./chat-assistant/FloatingAssistant";
import ChatSkeleton from "./chat-view/ChatSkeleton";
import HiringModal from "./chat-view/HiringModal";
import ShareWppModal from "./chat-view/ShareWppModal";
import toast from "react-hot-toast";

interface ChatViewProps {
  chat: Chat;
  onBack: () => void;
  onHeaderClick: () => void;
}

export function ChatView({ chat, onBack, onHeaderClick }: ChatViewProps) {
  const { userData } = useContext(AuthContext);
  const {
    info,
    getMoreMessages,
    sendMessage,
    socket,
    currentChat,
    isClient,
    loading,
  } = useChats();
  const [message, setMessage] = useState<string>("");
  const [files, setFiles] = useState<BigoFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState<boolean[]>([]);
  const [temporaryFiles, setTemporaryFiles] = useState<File[]>([]);
  useCreateChat();
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(
    null
  );
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(true);
  const [openSendWhatsAppModal, setOpenSendWhatsAppModal] = useState(false);

  const handleAttachFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleKeyUp = () => {
    if (typingTimeout) clearTimeout(typingTimeout);

    const timeout = setTimeout(() => {
      socket?.emit("iAmWriting", { isWriting: false });
    }, 1000);

    setTypingTimeout(timeout);
  };

  const ISendLastMessage =
    info.messages[info.messages.length - 1]?.senderId === userData?.id;

  const canSend =
    (message || files.length > 0) &&
    !loadingFiles.some((isLoading) => isLoading) &&
    !chat.isDisabled;

  const handleSend = (chatId: string) => {
    sendMessage(message, chatId, files);
    setMessage("");
    setFiles([]);
    setTemporaryFiles([]);
    setLoadingFiles([]);
  };

  const handleSendMessageWithFiles = async (newFiles: File[]) => {
    const filePromises = newFiles.map((file, index) =>
      uploadFileToServer(file)
        .then((fileUrl: string) => {
          setFiles((prevFiles) => [
            ...prevFiles,
            {
              url: fileUrl,
              fileType: file.type.includes("image") ? "image" : "video",
              fileSize: file.size,
            },
          ]);
          setLoadingFiles((prevLoading) => {
            const updatedLoading = [...prevLoading];
            updatedLoading[temporaryFiles.length + index] = false; // Adjust index for new files
            return updatedLoading;
          });
        })
        .catch((error: any) => {
          console.error("Error uploading file:", error);
          setLoadingFiles((prevLoading) => {
            const updatedLoading = [...prevLoading];
            updatedLoading[temporaryFiles.length + index] = false; // Adjust index for error handling
            return updatedLoading;
          });
        })
    );
    await Promise.all(filePromises);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = event.target.files
      ? Array.from(event.target.files)
      : [];
    if (selectedFiles.length > 0) {
      // Set the temporary files and initialize loading states for the new files
      setTemporaryFiles((prev) => [...prev, ...selectedFiles]);
      setLoadingFiles((prev) => [...prev, ...selectedFiles.map(() => true)]);

      // Call function to handle uploading files
      handleSendMessageWithFiles(selectedFiles);
    }
  };

  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop } = messagesContainerRef.current;
      if (scrollTop === 0) {
        getMoreMessages();
      }
    }
  };

  const scrollToTop = () => {
    if (window) {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <ChatHeader chat={chat} onBack={onBack} onHeaderClick={onHeaderClick} />

      {/* Messages */}
      <div
        id="chat"
        className="flex-1 overflow-y-auto bg-[#E4E4E4] p-4 flex-col gap-2 flex"
        onScroll={handleScroll}
        ref={messagesContainerRef}
      >
        {(loading || info.loadingMessages) && <ChatSkeleton />}
        {info.messages.map((msg) => {
          const iAmTheSender = msg.senderId === userData?.id;

          return (
            <div
              key={msg.id}
              className={`flex ${iAmTheSender ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl p-3 ${
                  iAmTheSender
                    ? "bg-[#E7FFDB] rounded-tr-sm"
                    : "bg-white rounded-tl-sm"
                }`}
              >
                {!!msg.attachment &&
                  msg.attachment.map((file, index) => (
                    <img
                      key={index}
                      src={file.url}
                      alt="Message attachment"
                      className="rounded-lg mb-2 max-w-[200px]"
                    />
                  ))}
                <p className="text-gray-800 text-sm">{msg.content}</p>
                <div className="flex justify-end items-center gap-1 mt-1">
                  <span className="text-xs text-gray-500">
                    {isoToDdmmyyyy(msg.createdAt)}
                  </span>

                  {iAmTheSender && (
                    <span
                      className={classNames(
                        "text-xs",
                        msg.status === "read"
                          ? "text-blue-500 font-bold"
                          : "text-gray-500"
                      )}
                    >
                      ✓✓
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      {temporaryFiles.length > 0 && (
        <div className="flex gap-2 px-4 pt-4">
          {temporaryFiles.map((file, index) => (
            <div
              key={index}
              className={classNames(
                loadingFiles[index] ? "animate-pulse" : "",
                "flex items-center gap-2 relative"
              )}
            >
              <img
                src={URL.createObjectURL(file)}
                alt="file"
                className="w-12 h-12 object-cover rounded-lg"
              />
              <button
                className="absolute top-1 right-1 bg-white rounded-lg p-1"
                onClick={() => {
                  setTemporaryFiles(
                    temporaryFiles.filter((_, i) => i !== index)
                  );
                  setFiles((prevFiles) =>
                    prevFiles.filter((_, i) => i !== index)
                  );
                  setLoadingFiles((prevLoading) =>
                    prevLoading.filter((_, i) => i !== index)
                  );
                  fileInputRef.current?.value &&
                    (fileInputRef.current.value = "");
                }}
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Input area */}
      <div className="p-2 bg-white">
        <div className="flex items-center gap-2 px-4 py-2">
          <Input
            onFocus={scrollToTop}
            onKeyDown={(e) => {
              if (e.key === "Enter" && canSend) {
                handleSend(chat.id);
              }
              socket?.emit("iAmWriting", { isWriting: true });
            }}
            onKeyUp={handleKeyUp}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe un mensaje"
            sufixIcon={
              <>
                <button onClick={handleAttachFileClick}>
                  <PaperClipIcon className="w-4 h-4 text-black" />
                </button>
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  multiple
                />
              </>
            }
          />
          <button
            onClick={() => {
              if (canSend) {
                handleSend(chat.id);
              }
            }}
            className="w-8 h-8 bg-primary-500 p-1.5 rounded-full aspect-square"
            disabled={!canSend}
          >
            <PaperAirplaneIcon className="text-white" />
          </button>
          <button
            onClick={() => setOpenSendWhatsAppModal(true)}
            className="w-8 h-8 bg-gray-400 p-1 rounded-full aspect-square"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="WhatsApp"
              className="w-full h-full"
            />
          </button>
        </div>
      </div>
      {!!currentChat && (
        <FloatingAssistant
          chat={currentChat}
          isClient={isClient}
          position={ISendLastMessage ? "left" : "right"}
          yMovement={temporaryFiles.length > 0 ? "4" : "0"}
        />
      )}
      <HiringModal
        callBack={() => setOpen(false)}
        open={open}
        setOpen={setOpen}
      />
      <ShareWppModal
        isUser={isClient}
        openSendWhatsAppModal={openSendWhatsAppModal}
        setOpenSendWhatsAppModal={setOpenSendWhatsAppModal}
        onClick={() => {
          if (!userData?.verifiedPhone || !userData.phone) {
            toast.error(
              `Por favor verifica tu número de teléfono para enviarlo al ${isClient ? "cuidador" : "dueño"}`
            );
            return;
          }

          sendMessage(userData?.phone, chat.id, [], true);
          setOpenSendWhatsAppModal(false);
        }}
      />
    </div>
  );
}
