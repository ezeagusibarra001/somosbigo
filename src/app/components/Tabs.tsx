import React, { useEffect, useState } from "react";

interface Tab {
  label?: React.ReactNode;
  icon: React.ReactNode;
  content: React.ReactNode;
  isDisabled?: boolean;
}

interface TabsProps {
  tabs: Tab[];
  onChange: (activeIndex: number) => void;
  active?: number;
  noDivs?: boolean;
  hasLine?: boolean;
  prefixComponent?: React.ReactNode;
  suffixComponent?: React.ReactNode;
}

const Tabs = ({
  tabs,
  onChange,
  noDivs = false,
  active = 0,
  hasLine = false,
  prefixComponent,
  suffixComponent,
}: TabsProps) => {
  const [activeTab, setActiveTab] = useState(active);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    onChange(index);
  };

  useEffect(() => {
    setActiveTab(active);
  }, [active]);

  return (
    <div className="w-full">
      <div className="w-full flex gap-4 items-center">
        {prefixComponent}
        <div className="flex flex-wrap justify-between w-full">
          {tabs.map((tab, index) => (
            <div
              key={index}
              style={{
                width: `${100 / tabs.length}%`,
              }}
              className={`py-2 text-center px-4 cursor-pointer flex flex-col justify-start items-center
              ${index !== tabs.length - 1 && !noDivs && "border-r border-grey-200"}
              ${
                hasLine && activeTab === index
                  ? "border-b-2 border-primary-500"
                  : ""
              }
              `}
              onClick={() => {
                if (tab.isDisabled) {
                  return;
                }
                handleTabClick(index);
              }}
            >
              <p
                className={`${
                  index === activeTab
                    ? "text-primary-800 font-medium"
                    : "text-grey"
                } text-xs sm:text-sm md:text-base`}
              >
                {tab.label}
              </p>
              <div>{tab.icon}</div>
            </div>
          ))}
        </div>
        {suffixComponent}
      </div>

      <div className="p-4 mt-2">{tabs[activeTab]?.content}</div>
    </div>
  );
};

export default Tabs;
