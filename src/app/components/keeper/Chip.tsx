import { classNames } from "@/utils/app/className";
import { PlusIcon } from "@heroicons/react/24/outline";
import React from "react";

interface Chip {
  active?: boolean;
  text?: string;
  callBack?: () => void;
  loading?: boolean;
}

export default function Chip({ active, text, callBack, loading }: Chip) {
  if (loading) {
    return (
      <button className="flex gap-2 items-center py-1 px-2 rounded-lg bg-background-stroke/50 animate-pulse w-28 h-8"></button>
    );
  }
  return (
    <button
      onClick={callBack}
      className={classNames(
        active
          ? "border-primary-500 text-primary-500 bg-primary-500/5"
          : "border-background-stroke text-background-stroke",
        "flex gap-2 items-center py-1 px-2  rounded-lg border"
      )}
    >
      <PlusIcon className="w-4 h-4" />
      <span className="font-regular text-base">{text}</span>
    </button>
  );
}
