import Button from "@/app/components/Button";
import Divider from "@/app/components/Divider";
import { api } from "@/config/axios.config";
import { classNames } from "@/utils/app/className";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface NotificationItemProps {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  icon: React.ReactNode;
  button?: {
    href: string;
    text: string;
  };
  isRead: boolean;
  hasDivider: boolean;
}

export default function NotificationItem({
  id,
  title,
  subtitle,
  date,
  icon,
  button,
  isRead,
  hasDivider,
}: NotificationItemProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRead = async () => {
    try {
      if (id === "basic-info") return;
      setLoading(true);
      await api.put("/notifications", { ids: [id] });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = async (href: string) => {
    try {
      setLoading(true);
      if (id !== "basic-info" && !isRead) {
        await api.put("/notifications", { ids: [id] });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      router.push(href);
    }
  };

  return (
    <>
      <div
        className={classNames(
          id === "basic-info" ? "bg-yellow/30" : "",
          loading && !button ? "animate-pulse bg-gray-50" : "",
          "flex flex-col md:flex-row md:justify-between p-4"
        )}
      >
        <div className="flex items-center w-full">
          <div className="relative">
            {!isRead && (
              <div className="w-3 h-3 bg-red rounded-full absolute top-0 -left-1.5 border border-white"></div>
            )}
            {icon}
          </div>
          <div className="flex flex-col gap-2 pr-10">
            <h3 className="text-[#515151] font-bold">{title}</h3>
            <p className="font-regular text-sm text-[#9CA3AF] pr-1">
              {subtitle}
            </p>
          </div>
        </div>
        <div className="text-xs text-[#9CA3AF] flex flex-col gap-2 items-end justify-between min-w-44">
          <span className="lg:whitespace-nowrap">{isoToDdmmyyyy(date)}</span>
          {button && (
            <Button
              isLoading={loading}
              disabled={loading}
              size="mini"
              text={button.text}
              onClick={() => handleClick(button.href)}
            />
          )}

          {!button && !isRead && (
            <span
              onClick={handleRead}
              className="text-[#9CA3AF] text-xs underline cursor-pointer"
            >
              Marcar como leído
            </span>
          )}
        </div>
      </div>
      {hasDivider && <Divider />}
    </>
  );
}
