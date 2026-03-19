import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import React from "react";
import { Steps, useKeeper } from "../cuidador/perfil/context/KeeperContext";

export default function Next() {
  const { disabled, loading, setActiveTab, activeTab } = useKeeper();
  return (
    <button
      onClick={() => {
        if (!disabled && !loading) {
          setActiveTab(Math.min(activeTab + 1, 5) as Steps);
        }
      }}
      className="w-full"
    >
      <div className="flex gap-2 items-center justify-end">
        <p className="font-regular">Siguiente</p>
        <ArrowLongRightIcon className="text-primary-500 w-8 h-8" />
      </div>
    </button>
  );
}
