import { useSearchForm } from "@/context/SearchFormContext";
import {
  PathConfig,
  StartConfig,
  StepperConfig,
} from "@/types/searchStepper.types";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import React from "react";
import InitialStep from "./searchFormStepper/InitialStep";
import Button from "../Button";

export default function SearchStepper() {
  const {
    STEPPER_CONFIG,
    currentStepIndex,
    currentPath,
    handlePrevStep,
    handleOptionClick,
    handleNextStep,
    loading,
  } = useSearchForm();

  const renderContent = () => {
    const currentConfig = STEPPER_CONFIG[currentPath];

    if (currentPath === "start") {
      return (
        <InitialStep
          currentConfig={currentConfig as StartConfig}
          handleOptionClick={handleOptionClick}
        />
      );
    }

    const steps = (currentConfig as PathConfig)?.steps || [];
    const currentStep = steps[currentStepIndex];

    if (!currentStep) return null;

    return (
      <motion.div
        key={currentStepIndex}
        initial={{ opacity: 0, x: 50, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -50, scale: 0.98 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="relative"
      >
        <h4 className="text-xl md:text-2xl font-semibold text-primary-600 text-center mb-6">
          {currentStep.title}
        </h4>
        <div className="mt-6">{currentStep.component}</div>
        <div className="flex justify-between items-center mt-8">
          {(currentStepIndex > 0 || currentPath !== "start") && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevStep}
              className="flex items-center gap-2 text-primary-600 hover:text-primary-800 font-semibold transition-colors duration-300"
            >
              <ArrowLeftIcon className="text-xl w-4" />
              Atrás
            </motion.button>
          )}
          {!!currentStep.hasNextButton && (
            <div className="min-w-[120px]">
              <Button
                disabled={
                  (currentStep.canPass && !currentStep.canPass()) || loading
                }
                text={currentStep.hasNextButton}
                onClick={handleNextStep}
                isLoading={loading}
              />
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative bg-white shadow-xl p-8 rounded-lg h-full flex flex-col gap-4 w-full sm:w-10/12 lg:w-2/3 mx-auto xl:w-1/2 sm:mb-4">
      {renderContent()}
    </div>
  );
}
