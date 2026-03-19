import Icon from "@/app/components/Icon";
import { useIsMobile } from "@/hooks/useIsMobile";
import { Disclosure } from "@headlessui/react";
import { InformationCircleIcon } from "@heroicons/react/20/solid";
import { ChevronDownIcon, UserIcon } from "@heroicons/react/24/outline";
import React from "react";

interface InfoCard {
  type: "about-me" | "contact" | "info";
  data: {
    label: string;
    value: string;
  }[];
}

export default function InfoCard({ type, data }: InfoCard) {
  const isMobile = useIsMobile(1024);
  const infoMap = {
    "about-me": {
      title: "Sobre mi:",
      icon: <Icon name={"petFootprint"} className="w-8 h-8 fill-primary-800" />,
    },
    contact: {
      title: "Contacto:",
      icon: <UserIcon className="w-8 h-8 fill-primary-800" />,
    },
    info: {
      title: "Información:",
      icon: <InformationCircleIcon className="w-8 h-8 fill-primary-800" />,
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md h-fit lg:h-full p-4">
      <Disclosure as="div" defaultOpen={!isMobile}>
        {({ open }) => (
          <>
            <dt>
              {isMobile ? (
                <Disclosure.Button className="w-full flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    {infoMap[type].icon}
                    <h4 className="font-regular lg:text-xl">
                      {infoMap[type].title}
                    </h4>
                  </div>
                  <span>
                    <ChevronDownIcon
                      className={`text-primary-800 h-5 w-5 transform ${
                        open ? "rotate-0" : "rotate-90"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </Disclosure.Button>
              ) : (
                <div className="w-full flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    {infoMap[type].icon}
                    <h4 className="font-regular lg:text-xl">
                      {infoMap[type].title}
                    </h4>
                  </div>
                </div>
              )}
            </dt>
            <Disclosure.Panel as="dd" className="p-2">
              <div className="flex flex-col gap-8 mt-8">
                {data.map((d) => (
                  <div key={d.label} className="flex flex-col">
                    <h4 className="font-light text-black">{d.label}</h4>
                    <p className="font-regular text-black first-letter:capitalize">
                      {d.value}
                    </p>
                  </div>
                ))}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </div>
  );
}
