import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import React from "react";

interface CheckItem {
  text: string;
  state: boolean;
}

export default function CheckItem({ text, state }: CheckItem) {
  return (
    <div className="flex gap-2 items-center">
      <div className="w-6 h-6">{state ? <CheckIcon /> : <XMarkIcon />}</div>
      <p className="font-regular text-sm text-black">{text}</p>
    </div>
  );
}
