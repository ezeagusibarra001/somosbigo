import React, { useState } from "react";
import { IconName } from "@/types/icon.types";
import { useSearchForm } from "@/context/SearchFormContext";
import Icon from "@/app/components/Icon";
import { motion } from "framer-motion";
import { SERVICES } from "@/constants/Services";

const SERVICE_OPTIONS = [
  {
    id: SERVICES["alojamiento"],
    icon: "cucha",
    text: "Guarderia",
    route: "/alojamiento",
  },
  {
    id: SERVICES["paseos"],
    icon: "walkingDog",
    text: "Paseos",
    route: "/paseos",
  },
];

export default function ServiceSelector() {
  const { handleNextStep, searchKeeperState, setSearchKeeperState } =
    useSearchForm();

  const isSelected = (option: string) => {
    return searchKeeperState.petService === option;
  };

  const handleClick = (option: string) => {
    setSearchKeeperState({
      ...searchKeeperState,
      petService: option,
    });
    handleNextStep();
  };

  return (
    <div className="grid grid-cols-2 gap-4 justify-center mt-2">
      {SERVICE_OPTIONS.map((so) => (
        <motion.div
          key={so.icon}
          data-testid={`${so.icon}-btn`}
          onClick={() => handleClick(so.id)}
          className={`flex flex-col justify-center items-center border rounded-lg p-2 w-full h-24 transition-all duration-300 ease-in-out cursor-pointer 
            ${
              isSelected(so.id)
                ? "border-primary-500 bg-primary-500/10 text-primary-500"
                : "border-background-stroke text-grey-400"
            }
          `}
          animate={
            isSelected(so.id)
              ? { scale: [1, 1.1, 1], opacity: [1, 0.8, 1] } // Efecto de titilación
              : {}
          }
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="h-8 w-8">
            <Icon
              name={so.icon as IconName}
              className={`transition-all duration-300 ease-in-out 
                ${isSelected(so.id) ? "stroke-primary-500" : "stroke-grey-400"}`}
            />
          </div>
          <div className="text-center font-regular text-xs sm:text-sm pt-2 md:text-base">
            {so.text}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
