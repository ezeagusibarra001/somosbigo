import { StartConfig, StepperConfig } from "@/types/searchStepper.types";
import { motion } from "framer-motion";
import React from "react";

interface InitialStep {
  currentConfig: StartConfig;
  handleOptionClick: (nextPath: keyof StepperConfig) => void;
}

export default function InitialStep({
  currentConfig,
  handleOptionClick,
}: InitialStep) {
  const { title, options } = currentConfig as StartConfig;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <h4 className="text-2xl font-semibold text-primary-600 text-center">
        {title}
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        {options.map((option, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white border border-primary-500 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 text-primary-700 hover:text-primary-900"
            onClick={() =>
              handleOptionClick(option.next as keyof StepperConfig)
            }
          >
            <h5 className="text-lg font-bold text-primary-500">
              {option.title}
            </h5>
            <p className="text-sm mt-2 text-grey-500">{option.subtitle}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
