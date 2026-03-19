import React from "react";

export default function TabIcon({
  step,
  label,
  activeTab,
}: {
  step: number;
  label: string;
  activeTab: number;
}) {
  return (
    <div className="flex flex-col justify-center items-center">
      <p
        className={`border-2 ${
          activeTab === step - 1
            ? "text-primary-500 border-primary-500"
            : "text-grey border-grey"
        } rounded-full w-8 h-8 flex items-center justify-center`}
      >
        {step}
      </p>
      <p
        className={`text-primary-800 hidden md:flex ${
          activeTab === step - 1 ? "font-bold" : ""
        }`}
      >
        {label}
      </p>
    </div>
  );
}
