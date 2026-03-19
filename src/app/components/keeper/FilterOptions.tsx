import { OptionFilter } from "@/types/global.types";
import {
  HandThumbDownIcon,
  HandThumbUpIcon,
} from "@heroicons/react/24/outline";
import {
  HandThumbDownIcon as HandDownSolid,
  HandThumbUpIcon as HandUpSolid,
} from "@heroicons/react/24/solid";
import React, { useCallback, useState } from "react";

interface FilterOpinionsProps {
  onSelect: (option: OptionFilter) => void;
}

export default function FilterOpinions({ onSelect }: FilterOpinionsProps) {
  const [activeOption, setActiveOption] = useState<OptionFilter>("todas");
  const isActive = useCallback(
    (option: OptionFilter) => {
      return activeOption === option;
    },
    [activeOption]
  );
  const handleOptionClick = (option: OptionFilter) => {
    setActiveOption(option);
    onSelect(option);
  };

  return (
    <div className="flex items-center space-x-4 border-2 border-grey-200 w-fit px-4 py-2 rounded-full">
      <button
        className={`focus:outline-none`}
        onClick={() => handleOptionClick("buenas")}
      >
        {isActive("buenas") ? (
          <HandUpSolid className="w-6 text-primary-800" />
        ) : (
          <HandThumbUpIcon className="w-6 text-primary-800" />
        )}
      </button>
      <div className="h-5 w-px bg-grey-200"></div>
      <button
        className={`focus:outline-none ${
          isActive("todas") ? "text-primary-800 font-bold" : "text-grey"
        }`}
        onClick={() => handleOptionClick("todas")}
      >
        Todas
      </button>
      <div className="h-5 w-px bg-grey-200"></div>
      <button
        className={`focus:outline-none`}
        onClick={() => handleOptionClick("malas")}
      >
        {isActive("malas") ? (
          <HandDownSolid className="w-6 text-primary-800" />
        ) : (
          <HandThumbDownIcon className="w-6 text-primary-800" />
        )}
      </button>
    </div>
  );
}
