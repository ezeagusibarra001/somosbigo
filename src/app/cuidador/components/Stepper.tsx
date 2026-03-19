import { classNames } from "@/utils/app/className";
import React from "react";
import { Steps, useKeeper } from "../perfil/context/KeeperContext";

interface Step {
  title: string;
  subtitle: string;
  step: Steps;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

export const Stepper = ({ steps, currentStep }: StepperProps) => {
  const { activeTab, setActiveTab, disabled, loading } = useKeeper();
  const percentage = ((currentStep + 1) / steps.length) * 100;
  return (
    <>
      {/* MOBILE */}
      <div className="bg-white grid grid-cols-3 items-center py-2 px-4 gap-4 rounded-lg md:bg-transparent md:hidden">
        <div className="w-20 h-20 relative mx-auto rounded-full flex justify-center items-center">
          <svg className="w-full h-full transform" viewBox="0 0 36 36">
            <path
              className="text-cream"
              d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="text-primary-500"
              d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={`${percentage}, 100`}
            />
          </svg>
          <p className="absolute font-bold text-primary-500">
            {currentStep + 1} de {steps.length}
          </p>
        </div>
        <div className="col-span-2">
          <h3 className="font-bold text-black">{steps[currentStep].title}</h3>
          <p className="font-light text-grey-500 text-sm">
            {steps[currentStep].subtitle}
          </p>
        </div>
      </div>
      {/* DESKTOP */}
      <div className="hidden md:flex justify-center items-center">
        {steps.map((s, index) => (
          <div
            className="cursor-pointer"
            onClick={() => {
              if ((s.step <= activeTab || !disabled) && !loading) {
                setActiveTab(s.step);
              }
            }}
            key={index}
          >
            <div className="flex items-center">
              <div
                className={classNames(
                  currentStep >= index
                    ? "border-primary-500 bg-primary-500/20 text-primary-500"
                    : "border-background-stroke bg-background text-gray-400",
                  "rounded-full w-16 h-16 flex justify-center items-center border font-bold text-3xl"
                )}
              >
                {index + 1}
              </div>
              <div
                className={classNames(
                  index === steps.length - 1 ? "hidden" : "",
                  currentStep >= index
                    ? "border-primary-500"
                    : "border-background-stroke",
                  "w-28 border-t"
                )}
              ></div>
            </div>
            <div
              className={classNames(
                steps.length - 1 === index ? "pl-2" : "",
                "w-20 h-20"
              )}
            >
              <p
                className={classNames(
                  currentStep >= index ? "text-primary-500" : "text-grey-500",
                  "font-bold text-lg mt-2 text-balance"
                )}
              >
                {s.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
