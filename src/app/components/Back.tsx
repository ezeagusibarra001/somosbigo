import { ArrowLongLeftIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React from "react";

interface BackProps {
  handleBack?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  text?: string;
}

export default function Back({ handleBack, text = "Regresar" }: BackProps) {
  const router = useRouter();
  const onClickHandler = handleBack ? handleBack : () => router.back();

  return (
    <div className="w-full">
      <button onClick={onClickHandler} className="w-fit">
        <div className="flex gap-2 items-center">
          <ArrowLongLeftIcon className="text-primary-500 w-8 h-8" />
          <p className="font-regular">{text}</p>
        </div>
      </button>
    </div>
  );
}
